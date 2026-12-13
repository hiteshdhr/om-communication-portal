"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/quotes", label: "Quotations" },
  { href: "/admin/invoices", label: "GST Bills" },
  { href: "/admin/tickets", label: "Service Tickets" },
];

export function NavLinks() {
  const path = usePathname();
  return (
    <>
      {LINKS.map((l) => {
        const active = l.href === "/admin" ? path === "/admin" : path.startsWith(l.href);
        return (
          <Link key={l.href} href={l.href} className={`navlink${active ? " active" : ""}`}>
            {l.label}
          </Link>
        );
      })}
    </>
  );
}
