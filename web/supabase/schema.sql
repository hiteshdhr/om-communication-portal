-- Om Communication Work: Supabase schema
-- Run once in Supabase Dashboard > SQL Editor. Safe to re-run (idempotent).
--
-- Security model: Row Level Security is ON for every table and NO policies are
-- granted to the anon/authenticated roles, so the public Supabase key cannot read
-- or write anything. All access goes through the Next.js API, which uses the
-- service-role key on the server and checks staff membership itself.


-- ─── Shared: updated_at trigger ──────────────────────────────────────────────
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- ─── Staff allow-list (who may use /admin) ───────────────────────────────────
create table if not exists public.staff (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  email      text not null,
  created_at timestamptz not null default now()
);

-- ─── Document numbering (atomic, safe under concurrent requests) ─────────────
create table if not exists public.document_counters (
  scope text primary key,
  value bigint not null
);

-- p_kind: 'QT' -> QT-2026-001, 'INV' -> INV-2026-001 (reset each calendar year, IST)
--         'TICKET' -> OCW-1001, OCW-1002 ... (never resets)
create or replace function public.next_document_number(p_kind text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_year int := extract(year from (now() at time zone 'Asia/Kolkata'))::int;
  v_scope text;
  v_next bigint;
begin
  if p_kind = 'TICKET' then
    insert into document_counters (scope, value) values ('TICKET', 1001)
    on conflict (scope) do update set value = document_counters.value + 1
    returning value into v_next;
    return 'OCW-' || v_next;
  elsif p_kind in ('QT', 'INV') then
    v_scope := p_kind || '-' || v_year;
    insert into document_counters (scope, value) values (v_scope, 1)
    on conflict (scope) do update set value = document_counters.value + 1
    returning value into v_next;
    return p_kind || '-' || v_year || '-' || lpad(v_next::text, 3, '0');
  else
    raise exception 'Unknown document kind: %', p_kind;
  end if;
end;
$$;

-- ─── Rate limiting (fixed window, shared by every Worker instance) ───────────
create table if not exists public.rate_limits (
  key          text not null,
  window_start timestamptz not null,
  count        int not null default 0,
  primary key (key, window_start)
);

-- Returns true when the request is allowed.
create or replace function public.check_rate_limit(p_key text, p_limit int, p_window_seconds int)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_window timestamptz := to_timestamp(floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds);
  v_count int;
begin
  insert into rate_limits (key, window_start, count) values (p_key, v_window, 1)
  on conflict (key, window_start) do update set count = rate_limits.count + 1
  returning count into v_count;

  if random() < 0.01 then
    delete from rate_limits where window_start < now() - interval '1 day';
  end if;

  return v_count <= p_limit;
end;
$$;

-- ─── Leads & quotes (one row per enquiry; becomes a quote when priced) ───────
-- status: New/Contacted are enquiry stages; Draft/Sent/Approved are quote
-- stages; Lost closes either.
create table if not exists public.leads_quotes (
  id              uuid primary key default gen_random_uuid(),
  quote_number    text unique,
  customer_name   text not null check (char_length(customer_name) between 1 and 100),
  company_name    text,
  phone           text not null check (char_length(phone) between 8 and 20),
  email           text,
  address         text,
  city            text,
  customer_state  text not null default 'Delhi',
  customer_gstin  text,
  space_type      text,
  service_type    text,
  services        text[] not null default '{}',
  requirement     text,
  scale           text,
  source          text not null default 'website',
  items           jsonb not null default '[]'::jsonb,
  subtotal        numeric(12,2) not null default 0,
  gst_type        text not null default 'CGST_SGST' check (gst_type in ('CGST_SGST', 'IGST')),
  cgst            numeric(12,2) not null default 0,
  sgst            numeric(12,2) not null default 0,
  igst            numeric(12,2) not null default 0,
  gst_amount      numeric(12,2) not null default 0,
  total_amount    numeric(12,2) not null default 0,
  valid_until     date,
  terms           text,
  notes           text,
  status          text not null default 'New'
                  check (status in ('New', 'Contacted', 'Draft', 'Sent', 'Approved', 'Lost')),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index if not exists leads_quotes_status_idx on public.leads_quotes (status, created_at desc);
drop trigger if exists leads_quotes_updated_at on public.leads_quotes;
create trigger leads_quotes_updated_at before update on public.leads_quotes
  for each row execute function public.set_updated_at();

-- ─── Invoices (GST bills) ────────────────────────────────────────────────────
create table if not exists public.invoices (
  id              uuid primary key default gen_random_uuid(),
  invoice_number  text not null unique,
  quote_id        uuid references public.leads_quotes(id) on delete set null,
  customer_name   text not null,
  phone           text,
  email           text,
  address         text,
  city            text,
  customer_state  text not null default 'Delhi',
  customer_gstin  text,
  items           jsonb not null default '[]'::jsonb,
  subtotal        numeric(12,2) not null default 0,
  gst_type        text not null default 'CGST_SGST' check (gst_type in ('CGST_SGST', 'IGST')),
  cgst            numeric(12,2) not null default 0,
  sgst            numeric(12,2) not null default 0,
  igst            numeric(12,2) not null default 0,
  gst_amount      numeric(12,2) not null default 0,
  total_amount    numeric(12,2) not null default 0,
  amount_paid     numeric(12,2) not null default 0 check (amount_paid >= 0),
  payment_status  text not null default 'Unpaid' check (payment_status in ('Unpaid', 'Partial', 'Paid')),
  invoice_date    date not null default ((now() at time zone 'Asia/Kolkata')::date),
  due_date        date,
  terms           text,
  notes           text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index if not exists invoices_date_idx on public.invoices (invoice_date desc);
create index if not exists invoices_quote_idx on public.invoices (quote_id);
drop trigger if exists invoices_updated_at on public.invoices;
create trigger invoices_updated_at before update on public.invoices
  for each row execute function public.set_updated_at();

-- ─── Support / AMC tickets ───────────────────────────────────────────────────
create table if not exists public.tickets (
  id                  uuid primary key default gen_random_uuid(),
  ticket_id           text not null unique,
  customer_name       text not null check (char_length(customer_name) between 1 and 100),
  phone               text not null check (char_length(phone) between 8 and 20),
  address             text,
  service_category    text,
  issue_description   text not null check (char_length(issue_description) between 1 and 2000),
  installation_ref    text,
  priority            text not null default 'Medium' check (priority in ('Low', 'Medium', 'High', 'Critical')),
  assigned_technician text,
  status              text not null default 'Open' check (status in ('Open', 'Assigned', 'In Progress', 'Resolved')),
  resolved_at         timestamptz,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);
create index if not exists tickets_status_idx on public.tickets (status, created_at desc);
drop trigger if exists tickets_updated_at on public.tickets;
create trigger tickets_updated_at before update on public.tickets
  for each row execute function public.set_updated_at();

-- ─── Lock everything down: RLS on, no anon/authenticated access ──────────────
alter table public.staff             enable row level security;
alter table public.document_counters enable row level security;
alter table public.rate_limits       enable row level security;
alter table public.leads_quotes      enable row level security;
alter table public.invoices          enable row level security;
alter table public.tickets           enable row level security;

revoke all on public.staff, public.document_counters, public.rate_limits,
              public.leads_quotes, public.invoices, public.tickets
  from anon, authenticated;
grant select, insert, update, delete on public.staff, public.document_counters, public.rate_limits,
              public.leads_quotes, public.invoices, public.tickets
  to service_role;

-- RPC functions are callable through the public API by default; restrict them
-- to the server so nobody can burn document numbers or fill the rate table.
revoke execute on function public.next_document_number(text) from public, anon, authenticated;
revoke execute on function public.check_rate_limit(text, int, int) from public, anon, authenticated;
grant execute on function public.next_document_number(text) to service_role;
grant execute on function public.check_rate_limit(text, int, int) to service_role;

-- ─── After creating your staff login in Authentication > Users, run: ────────
-- insert into public.staff (user_id, email)
-- select id, email from auth.users where email = 'you@example.com'
-- on conflict (user_id) do nothing;
