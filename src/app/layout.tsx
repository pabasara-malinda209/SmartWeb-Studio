import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartWeb Studio — Create. Design. Publish.",
  description: "Build a beautiful website without writing code.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
