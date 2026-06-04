"use client";

import { useState } from "react";
import { NavItem } from "./NavItem";
import { LayoutDashboard, BookOpen, GraduationCap, Settings, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "Courses", icon: BookOpen, href: "#courses" },
  { label: "Achievements", icon: GraduationCap, href: "#achievements" },
  { label: "Settings", icon: Settings, href: "#settings" },
];

export function Sidebar() {
  const [activeItem, setActiveItem] = useState("/");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-[#090909]/80 backdrop-blur-md border-b border-zinc-800/50 z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-zinc-100">LearnDash</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50 transition-colors"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed top-16 left-0 right-0 bg-[#090909] border-b border-zinc-800/50 z-40 p-4 flex flex-col gap-2"
          >
            {navItems.map((item) => (
              <NavItem
                key={item.href + item.label}
                icon={item.icon}
                label={item.label}
                href={item.href}
                isActive={activeItem === item.href}
                onClick={() => {
                  setActiveItem(item.href);
                  setMobileMenuOpen(false);
                }}
              />
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <nav className="hidden md:flex flex-col w-20 lg:w-64 h-screen fixed top-0 left-0 border-r border-zinc-800/50 bg-[#090909]/50 backdrop-blur-xl z-50 transition-all duration-300">
        <div className="flex items-center justify-center lg:justify-start gap-3 h-20 px-6 border-b border-zinc-800/50">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/20">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-zinc-100 hidden lg:block text-lg tracking-wide">
            LearnDash
          </span>
        </div>

        <div className="flex-1 py-6 px-3 flex flex-col gap-2 overflow-y-auto">
          {navItems.map((item) => (
            <NavItem
              key={item.href + item.label}
              icon={item.icon}
              label={item.label}
              href={item.href}
              isActive={activeItem === item.href}
              onClick={() => setActiveItem(item.href)}
            />
          ))}
        </div>
        
        <div className="p-4 border-t border-zinc-800/50">
          <div className="flex items-center justify-center lg:justify-start gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex-shrink-0" />
            <div className="hidden lg:flex flex-col">
              <span className="text-sm font-medium text-zinc-200">Alex Student</span>
              <span className="text-xs text-zinc-500">Pro Plan</span>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
