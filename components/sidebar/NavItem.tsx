"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { type LucideIcon } from "lucide-react";

interface NavItemProps {
  icon: LucideIcon;
  label: string;
  href: string;
  isActive: boolean;
  onClick: () => void;
}

export function NavItem({ icon: Icon, label, href, isActive, onClick }: NavItemProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`relative flex items-center gap-3 rounded-xl px-4 py-3 transition-colors ${
        isActive ? "text-zinc-100" : "text-zinc-500 hover:text-zinc-300"
      }`}
    >
      {isActive && (
        <motion.div
          layoutId="sidebar-active-indicator"
          className="absolute inset-0 rounded-xl bg-zinc-800/80 shadow-[0_0_15px_rgba(99,102,241,0.1)] border border-zinc-700/50"
          initial={false}
          transition={{ type: "spring", stiffness: 400, damping: 35 }}
        />
      )}
      <span className="relative z-10 flex items-center justify-center">
        <Icon className="h-5 w-5" />
      </span>
      <span className="relative z-10 block md:hidden lg:block font-medium text-sm">
        {label}
      </span>
    </Link>
  );
}
