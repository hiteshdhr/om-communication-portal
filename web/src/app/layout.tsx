import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "OCW Admin", template: "%s | OCW Admin" },
  description: "Om Communication Work: quotes, GST bills and service tickets",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
