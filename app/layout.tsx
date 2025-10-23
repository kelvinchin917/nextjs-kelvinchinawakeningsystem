// app/layout.tsx
import type { Metadata, Viewport } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Kelvin Awakening System",
  description: "Next.js layout demo",
};

export const viewport: Viewport = {
  themeColor: "#0ea5e9",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hans">
      <body className="min-h-dvh bg-neutral-950 text-neutral-100">
        <Nav />
        <main className="mx-auto w-full max-w-5xl px-4 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
