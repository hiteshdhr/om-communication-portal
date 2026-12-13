"use client";
import { useRouter } from "next/navigation";
import { browserClient } from "@/lib/supabase/browser";

export function SignOutButton() {
  const router = useRouter();
  async function signOut() {
    await browserClient().auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }
  return (
    <button className="btn ghost small" style={{ color: "#d6d8dc", padding: "4px 0" }} onClick={signOut}>
      Sign out
    </button>
  );
}
