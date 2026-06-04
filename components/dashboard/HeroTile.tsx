"use client";

import { Flame } from "lucide-react";
import { motion } from "framer-motion";

const variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function HeroTile() {
  return (
    <motion.article
      variants={variants}
      className="col-span-1 md:col-span-2 lg:col-span-3 relative overflow-hidden flex flex-col justify-between min-h-[240px] rounded-3xl border border-zinc-800 bg-[#111] p-8 shadow-xl shadow-black/50"
    >
      <div className="absolute inset-0 bg-noise opacity-[0.15]" />
      <div className="absolute -top-32 -left-32 w-[30rem] h-[30rem] rounded-full bg-gradient-to-br from-indigo-600/20 to-violet-600/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 mb-8">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-100 mb-3">
          Welcome back, Alex
        </h1>
        <p className="text-lg text-zinc-400">
          Ready to conquer another day of learning? Let&apos;s dive in.
        </p>
      </div>

      <div className="relative z-10 flex items-center gap-4 mt-auto">
        <div className="flex items-center justify-center w-14 h-14 rounded-2xl border border-orange-500/20 bg-orange-500/10 shadow-[0_0_15px_rgba(249,115,22,0.1)]">
          <Flame className="w-7 h-7 text-orange-500" />
        </div>
        <div className="flex flex-col">
          <span className="text-3xl font-bold leading-none text-zinc-100 mb-1">12</span>
          <span className="text-sm font-semibold uppercase tracking-wide text-orange-500">Day Streak</span>
        </div>
      </div>
    </motion.article>
  );
}
