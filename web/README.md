# OCW Portal: Next.js API + staff admin (Cloudflare Workers + Supabase)

Replaces the Java/Spring backend. This app holds:

- **Public API** used by the existing website (`frontend/`): leads, tickets, tracking.
- **Staff admin** at `/admin`: leads, quotations, GST bills, service tickets, PDFs.

The public marketing site stays in `frontend/` (Vite) for now and calls this API.

## API

| Method | Path | Who | Purpose |
|---|---|---|---|
| POST | `/api/leads` | public (5/min/IP) | Book Service, Get a Quote, Contact forms |
| GET | `/api/leads/{id}` | public (20/min/IP) | "Track my request" (status only, no personal data) |
| POST | `/api/tickets` | public (5/min/IP) | Raise a complaint; returns `ticket_id` e.g. `OCW-1001` |
| GET | `/api/tickets/{ticketId}` | public (20/min/IP) | Track a ticket (customer name masked) |
| GET | `/api/tickets` | staff | List tickets (`?status=Open`) |
| PATCH | `/api/tickets/{ticketId}` | staff | Status, priority, technician |
| GET/POST | `/api/quotes` | staff | List (`?kind=leads|quotes`, `?status=`) / create (`lead_id` to price a lead) |
| GET/PUT | `/api/quotes/{id}` | staff | Read / edit; numbers `QT-2026-001` assigned on first save as a quote |
| GET | `/api/quotes/{id}/pdf` | staff | Quotation PDF (`?download=1` to download) |
| GET/POST | `/api/invoices` | staff | List / create (`quote_id` copies a quote); numbers `INV-2026-001` |
| GET/PUT | `/api/invoices/{id}` | staff | Read / edit / record `amount_paid` |
| GET | `/api/invoices/{id}/pdf` | staff | GST bill PDF |
| GET | `/api/health` | public | API + database check for uptime monitors |

GST: customer state Delhi → CGST 9% + SGST 9%; any other state → IGST 18%.
Totals are always computed on the server. Payment status follows `amount_paid`.
The lead and ticket endpoints accept the website's existing field names
(`clientName`, `facilityType`, `servicesRequired`, …) as well as snake_case.

## Migration plan

1. **Supabase project** (free tier): create one in the Mumbai (ap-south-1) region.
2. **Database**: open SQL Editor, paste `supabase/schema.sql`, run. Safe to re-run.
3. **Staff login**: Authentication → Users → *Add user* (email + password, auto-confirm).
   Then in SQL Editor:
   ```sql
   insert into public.staff (user_id, email)
   select id, email from auth.users where email = 'you@example.com';
   ```
   Also turn **off** "Allow new users to sign up" (Authentication → Sign In / Providers),
   so only staff you add can log in.
4. **Local check**: `cp .env.example .env.local`, fill the three Supabase values from
   Project Settings → API, then `npm install && npm run dev` and open http://localhost:3000/admin.
5. **Deploy to Cloudflare** (Workers, via OpenNext):
   - Workers & Pages → Create → Import the GitHub repo, root directory `web`,
     build command `npx opennextjs-cloudflare build`, deploy command `npx opennextjs-cloudflare deploy`.
   - Build variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
   - Runtime secret: `SUPABASE_SERVICE_ROLE_KEY` (Settings → Variables and Secrets, type *Secret*).
   - `PUBLIC_SITE_ORIGINS` in `wrangler.jsonc` must list the public website's exact origin(s).
6. **Repoint the website**: in the `frontend` Cloudflare project set
   `VITE_API_URL=https://<this worker URL>` and `VITE_ADMIN_URL=https://<this worker URL>`, rebuild.
7. **Verify**: submit the Book Service form and a complaint on the live site; both should
   appear in `/admin`. Track the ticket number on the Complaint page.
8. **Monitor**: point `.github/workflows/uptime.yml` at the new API by setting the repo variable
   `UPTIME_API_URL`, and change its health path to `/api/health`.
9. **Retire Railway** only after step 7 passes.

## Commands

```
npm run dev       # local dev server (http://localhost:3000)
npm test          # GST maths + PDF rendering tests
npm run preview   # build for Workers and run it locally in wrangler
npm run deploy    # build and deploy to Cloudflare
```

## Not migrated yet

- **Online payments (Razorpay)**: deliberately left out. The website's `/pay/:invoiceNumber`
  page still calls the old Java endpoints and will not work against this API.
- Site surveys, audit log, admin "change password / log out all sessions" from the old admin
  (Supabase Auth handles passwords; use *Send password recovery* in the dashboard).
