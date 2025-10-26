import type { Metadata } from "next";
import { cn } from "@/lib/utils";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ritam Reviews Dashboard",
  description:
    "Unified hotel review intelligence for Indian hoteliers – Ritam Reviews Dashboard."
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className={cn("min-h-screen bg-slate-50 font-sans text-neutral-900")}>
        {children}
      </body>
    </html>
  );
}
