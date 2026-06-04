"use client";

import { motion } from "framer-motion";

const weekData = [40, 65, 35, 80, 55, 90, 75];
const dayLabels = ["M", "T", "W", "T", "F", "S", "S"];

const variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function ActivityTile() {
  return (
    <motion.article
      variants={variants}
      className="col-span-1 relative flex flex-col overflow-hidden rounded-3xl border border-zinc-800 bg-[#1a1a1a] p-6 min-h-[240px]"
    >
      <div className="absolute inset-0 bg-noise opacity-[0.08]" />

      <div className="relative z-10 flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-zinc-100 tracking-wide">Activity</h2>
        <span className="rounded-md border border-zinc-700/50 bg-zinc-800/80 px-2 py-1 text-xs font-medium text-zinc-400">
          This Week
        </span>
      </div>

      <div className="relative z-10 flex h-32 flex-1 items-end justify-between gap-3 mt-auto">
        {weekData.map((val, i) => {
          const isToday = i === weekData.length - 1;
          return (
            <div key={i} className="flex h-full flex-1 flex-col items-center gap-2 justify-end">
              <div className="relative flex h-full w-full items-end rounded-md bg-zinc-800/50">
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: val / 100 }}
                  transition={{ duration: 1, type: "spring", bounce: 0.3, delay: i * 0.1 }}
                  style={{ originY: 1 }}
                  className={`h-full w-full rounded-md ${
                    isToday
                      ? "bg-gradient-to-t from-cyan-500 to-blue-500 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
                      : "bg-zinc-600"
                  }`}
                />
              </div>
              <span className={`text-xs font-bold ${isToday ? "text-cyan-500" : "text-zinc-500"}`}>
                {dayLabels[i]}
              </span>
            </div>
          );
        })}
      </div>
    </motion.article>
  );
}
