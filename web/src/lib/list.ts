import type { NextRequest } from "next/server";

const DEFAULT_LIMIT = 50;
const MAX_LIMIT = 200;

export interface ListParams {
  from: number;
  to: number;
  q: string;
}

// ?limit=&offset=&q= for the admin lists. Bad values fall back to safe ones.
export function listParams(req: NextRequest): ListParams {
  const params = req.nextUrl.searchParams;
  const limit = clamp(Number(params.get("limit")) || DEFAULT_LIMIT, 1, MAX_LIMIT);
  const offset = Math.max(0, Math.floor(Number(params.get("offset")) || 0));
  return { from: offset, to: offset + limit - 1, q: cleanSearch(params.get("q")) };
}

// Keeps letters (with Hindi vowel signs), digits, spaces and the few symbols found in names, phone
// numbers and document numbers. Everything else is dropped so the text can be
// placed inside a PostgREST or() filter without changing its meaning.
export function cleanSearch(raw: string | null): string {
  return (raw ?? "").replace(/[^\p{L}\p{M}\p{N}\s@.+-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 60);
}

// customer_name.ilike."*ram*",phone.ilike."*ram*" for supabase-js .or().
// The value is quoted, and cleanSearch already removed quotes and commas.
export function searchFilter(q: string, columns: string[]): string {
  return columns.map((c) => `${c}.ilike."*${q}*"`).join(",");
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, Math.floor(n)));
}
