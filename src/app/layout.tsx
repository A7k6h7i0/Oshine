import type { Metadata } from "next";
import { Montserrat, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Oshine – Multipurpose Creative WordPress Theme",
  description:
    "A beautiful and powerful WordPress theme for creative professionals and businesses to build stunning websites.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${montserrat.variable} ${sourceSans.variable} min-h-screen bg-background font-[family-name:var(--font-source-sans)] text-foreground antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
