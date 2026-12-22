import { Suspense } from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NewsHub — Modern News Platform",
  description: "Next.js Cache Components news platform powered by DummyJSON",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <div className="flex min-h-screen flex-col">
          <Suspense
            fallback={
              <div className="h-16 border-b border-slate-200 bg-white/80 dark:border-slate-800 dark:bg-slate-950/80" />
            }
          >
            <Navbar />
          </Suspense>
          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
            {children}
          </main>
          <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
            NewsHub © 2026 — Next.js App Router & Cache Components
          </footer>
        </div>
      </body>
    </html>
  );
}