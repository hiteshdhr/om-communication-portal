import { redirect } from "next/navigation";
import { getStaffUser } from "@/lib/auth";
import { NavLinks } from "@/components/admin/NavLinks";
import { SignOutButton } from "@/components/admin/SignOutButton";

// Every page under /admin except /admin/login renders inside this gate.
export default async function StaffLayout({ children }: { children: React.ReactNode }) {
  const user = await getStaffUser();
  if (!user) redirect("/admin/login");

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          Om Communication Work<span>Staff portal</span>
        </div>
        <NavLinks />
        <div className="sidebar-foot">
          <div>{user.email}</div>
          <SignOutButton />
        </div>
      </aside>
      <main className="main">{children}</main>
    </div>
  );
}
