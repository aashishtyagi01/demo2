"use client";

import { motion } from "framer-motion";

const tileVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const activityData = [40, 65, 35, 80, 55, 90, 75];
const days = ["M", "T", "W", "T", "F", "S", "S"];

export function ActivityTile() {
  return (
    <motion.article 
      variants={tileVariants}
      className="col-span-1 md:col-span-1 lg:col-span-1 bg-[#1a1a1a] border border-zinc-800 rounded-3xl p-6 relative overflow-hidden flex flex-col min-h-[240px]"
    >
      <div className="absolute inset-0 bg-noise opacity-[0.08]"></div>
      
      <div className="relative z-10 mb-6 flex justify-between items-center">
        <h2 className="text-lg font-bold text-zinc-100 tracking-wide">Activity</h2>
        <span className="text-xs font-medium text-zinc-400 bg-zinc-800/80 px-2 py-1 rounded-md border border-zinc-700/50">This Week</span>
      </div>

      <div className="relative z-10 flex-1 flex items-end justify-between gap-3 mt-auto h-32">
        {activityData.map((value, i) => (
          <div key={i} className="flex flex-col items-center gap-2 flex-1 h-full justify-end">
            <div className="w-full bg-zinc-800/50 rounded-md relative flex items-end h-full">
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: value / 100 }}
                transition={{ duration: 1, type: "spring", bounce: 0.3, delay: i * 0.1 }}
                style={{ originY: 1 }}
                className={`w-full h-full rounded-md ${
                  i === activityData.length - 1 
                    ? "bg-gradient-to-t from-cyan-500 to-blue-500 shadow-[0_0_12px_rgba(6,182,212,0.3)]" 
                    : "bg-zinc-600"
                }`}
              />
            </div>
            <span className={`text-xs font-bold ${i === activityData.length - 1 ? "text-cyan-500" : "text-zinc-500"}`}>
              {days[i]}
            </span>
          </div>
        ))}
      </div>
    </motion.article>
  );
}
