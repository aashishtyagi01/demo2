import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/sidebar/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LearnDash - Student Learning Dashboard",
  description: "A full-stack learning dashboard built with Next.js 14 and Supabase.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} flex min-h-screen flex-col overflow-x-hidden bg-[#090909] text-zinc-100 selection:bg-indigo-500/30 selection:text-indigo-200 md:flex-row`}
      >
        <Sidebar />
        <div className="flex-1 pt-16 md:ml-20 md:pt-0 lg:ml-64">
          <div className="mx-auto w-full max-w-7xl p-4 md:p-8">{children}</div>
        </div>
      </body>
    </html>
  );
}
