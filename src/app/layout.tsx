import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TokenFlame — JWT inspector & forensic analyzer",
  description: "JWT inspector & forensic analyzer. Powered by MiMo v2.5 Pro.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
