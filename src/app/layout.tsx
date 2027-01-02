import type { Metadata } from "next";
import { Manrope, Noto_Sans_Sinhala } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const bodyFont = Noto_Sans_Sinhala({
  subsets: ["sinhala", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-body",
});

const displayFont = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "SmartWeb Studio — Create. Design. Publish.",
  description: "Build a beautiful website without writing code.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="si">
      <body className={`${bodyFont.variable} ${displayFont.variable}`}><ThemeProvider>{children}</ThemeProvider></body>
    </html>
  );
}
