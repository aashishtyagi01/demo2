import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/sidebar/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LearnDash - Student Learning Dashboard",
  description: "A modern, full-stack student learning dashboard built with Next.js 14 and Supabase.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen flex flex-col md:flex-row overflow-x-hidden selection:bg-indigo-500/30 selection:text-indigo-200 bg-[#090909] text-zinc-100`}>
        <Sidebar />
        <div className="flex-1 md:ml-20 lg:ml-64 pt-16 md:pt-0 transition-all duration-300">
          <div className="p-4 md:p-8 max-w-7xl mx-auto w-full">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
