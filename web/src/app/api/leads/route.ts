import type { NextRequest } from "next/server";
import { adminDb } from "@/lib/supabase/admin";
import { json, preflight, rateLimit, readJson, serverError } from "@/lib/http";
import { firstError, leadInput } from "@/lib/validation";

export const OPTIONS = preflight;

// Public: Book Service finder, Get a Quote and Contact forms.
export async function POST(req: NextRequest) {
  const limited = await rateLimit(req, "lead", 5, 60);
  if (limited) return limited;

  const parsed = leadInput.safeParse(await readJson(req));
  if (!parsed.success) return json(req, { error: firstError(parsed.error) }, 400);

  const { data, error } = await adminDb()
    .from("leads_quotes")
    .insert({ ...parsed.data, status: "New" })
    .select("id")
    .single();
  if (error) return serverError(req, "leads.create", error.message);

  return json(req, {
    message: "Your inquiry has been received. Our team will contact you shortly.",
    id: data.id,
    inquiryId: data.id,
  });
}
