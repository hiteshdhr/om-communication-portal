import "server-only";
import type { User } from "@supabase/supabase-js";
import { adminDb } from "@/lib/supabase/admin";
import { sessionClient } from "@/lib/supabase/server";

// A signed-in Supabase user is not enough: they must also be in public.staff.
export async function getStaffUser(): Promise<User | null> {
  const supabase = await sessionClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;

  const { data: staff } = await adminDb()
    .from("staff")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();
  return staff ? data.user : null;
}
