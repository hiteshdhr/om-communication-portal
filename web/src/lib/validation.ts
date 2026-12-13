import { z } from "zod";

const text = (max: number) => z.string().trim().max(max);
const optionalText = (max: number) => text(max).optional().nullable().transform((v) => v || null);
const phone = z.string().trim().min(8, "Phone number looks too short").max(20);

// ─── Public lead form ────────────────────────────────────────────────────────
// Accepts the existing website payload (clientName, facilityType, …) and the
// new snake_case names, so old and new forms both work.
const leadRaw = z.object({
  clientName: text(100).optional(),
  customer_name: text(100).optional(),
  companyName: optionalText(150),
  company_name: optionalText(150),
  phone,
  email: z.union([z.email().max(150), z.literal("")]).optional().nullable(),
  facilityType: optionalText(100),
  space_type: optionalText(100),
  servicesRequired: z.array(text(100)).max(20).optional(),
  service_type: optionalText(200),
  message: optionalText(2000),
  requirement: optionalText(2000),
  siteLocation: optionalText(500),
  address: optionalText(500),
  city: optionalText(100),
  estimatedScale: optionalText(50),
  source: optionalText(50),
});

export const leadInput = leadRaw
  .transform((v) => {
    const services = v.servicesRequired ?? (v.service_type ? [v.service_type] : []);
    return {
      customer_name: (v.customer_name || v.clientName || "").trim(),
      company_name: v.company_name ?? v.companyName ?? null,
      phone: v.phone,
      email: v.email || null,
      space_type: v.space_type ?? v.facilityType ?? null,
      services,
      service_type: v.service_type ?? (services.length ? services.join(", ") : null),
      requirement: v.requirement ?? v.message ?? null,
      address: v.address ?? v.siteLocation ?? null,
      city: v.city ?? null,
      scale: v.estimatedScale ?? null,
      source: v.source ?? "website",
    };
  })
  .refine((v) => v.customer_name.length > 0, { message: "Name is required", path: ["customer_name"] });

// ─── Public ticket form ──────────────────────────────────────────────────────
export const PRIORITIES = ["Low", "Medium", "High", "Critical"] as const;
export const TICKET_STATUSES = ["Open", "Assigned", "In Progress", "Resolved"] as const;

const priority = z
  .string()
  .optional()
  .transform((p) => {
    const match = PRIORITIES.find((x) => x.toLowerCase() === (p ?? "").trim().toLowerCase());
    return match ?? "Medium";
  });

export const ticketInput = z
  .object({
    clientName: text(100).optional(),
    customer_name: text(100).optional(),
    phone,
    installationAddress: optionalText(500),
    address: optionalText(500),
    issueCategory: optionalText(100),
    service_category: optionalText(100),
    description: text(2000).optional(),
    issue_description: text(2000).optional(),
    installationId: optionalText(100),
    priority,
  })
  .transform((v) => ({
    customer_name: (v.customer_name || v.clientName || "").trim(),
    phone: v.phone,
    address: v.address ?? v.installationAddress ?? null,
    service_category: v.service_category ?? v.issueCategory ?? null,
    issue_description: (v.issue_description || v.description || "").trim(),
    installation_ref: v.installationId ?? null,
    priority: v.priority,
  }))
  .refine((v) => v.customer_name.length > 0, { message: "Name is required", path: ["customer_name"] })
  .refine((v) => v.issue_description.length > 0, { message: "Please describe the issue", path: ["issue_description"] });

export const ticketUpdate = z.object({
  status: z.enum(TICKET_STATUSES).optional(),
  priority: z.enum(PRIORITIES).optional(),
  assigned_technician: z.string().trim().max(100).nullable().optional(),
});

// ─── Admin: quotes & invoices ────────────────────────────────────────────────
const lineItem = z.object({
  description: text(300).min(1),
  hsn: optionalText(20).transform((v) => v ?? undefined),
  unit: optionalText(20).transform((v) => v ?? undefined),
  quantity: z.coerce.number().min(0).max(1_000_000),
  unit_price: z.coerce.number().min(0).max(100_000_000),
});

// Edit schemas must not carry defaults: zod fills defaults into .partial()
// schemas too, which would wipe items or payments on every save.
const customerFields = {
  customer_name: text(100).min(1),
  phone: optionalText(20),
  email: optionalText(150),
  address: optionalText(500),
  city: optionalText(100),
  customer_state: text(60),
  customer_gstin: optionalText(15),
  items: z.array(lineItem).max(200),
  terms: optionalText(3000),
  notes: optionalText(2000),
};

export const QUOTE_STATUSES = ["New", "Contacted", "Draft", "Sent", "Approved", "Lost"] as const;

const quoteFields = z.object({
  ...customerFields,
  company_name: optionalText(150),
  space_type: optionalText(100),
  service_type: optionalText(200),
  requirement: optionalText(2000),
  valid_until: optionalText(10),
  status: z.enum(QUOTE_STATUSES),
});

export const quoteUpdate = quoteFields.partial();
export const quoteInput = quoteFields.extend({
  customer_state: text(60).default("Delhi"),
  items: z.array(lineItem).max(200).default([]),
  status: z.enum(QUOTE_STATUSES).default("Draft"),
});

export const PAYMENT_STATUSES = ["Unpaid", "Partial", "Paid"] as const;

const invoiceFields = z.object({
  ...customerFields,
  invoice_date: optionalText(10),
  due_date: optionalText(10),
  amount_paid: z.coerce.number().min(0),
});

export const invoiceUpdate = invoiceFields.partial();
export const invoiceInput = invoiceFields.extend({
  quote_id: z.uuid().nullable().optional(),
  customer_state: text(60).default("Delhi"),
  items: z.array(lineItem).max(200).default([]),
  amount_paid: z.coerce.number().min(0).default(0),
});

export function firstError(error: z.ZodError): string {
  return error.issues[0]?.message ?? "Invalid request";
}
