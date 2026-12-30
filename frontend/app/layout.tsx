import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Operon | Business operations workspace",
  description: "A frontend skeleton for understanding renewal risk and planning evidence-backed follow-ups.",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-7xl flex-1 px-5 sm:px-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
