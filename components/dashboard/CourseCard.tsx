"use client";

import * as LucideIcons from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Course } from "@/types";

const tileVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Small delay to ensure smooth animation on mount
    const timer = setTimeout(() => {
      setProgress(course.progress);
    }, 100);
    return () => clearTimeout(timer);
  }, [course.progress]);

  const Icon = LucideIcons[course.icon_name as keyof typeof LucideIcons] as React.ElementType || LucideIcons.Book;

  return (
    <motion.article
      variants={tileVariants}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="col-span-1 bg-[#1a1a1a] border border-zinc-800 hover:border-indigo-500/50 rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden group min-h-[220px]"
    >
      <div className="absolute inset-0 bg-noise opacity-[0.05]"></div>
      
      <div className="relative z-10 flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-zinc-800/80 border border-zinc-700 flex items-center justify-center group-hover:bg-indigo-500/10 group-hover:border-indigo-500/30 transition-colors duration-300 shadow-inner">
          <Icon className="w-6 h-6 text-zinc-300 group-hover:text-indigo-400 transition-colors duration-300" />
        </div>
        <div className="text-xs font-bold text-zinc-400 bg-zinc-900/80 px-2 py-1 rounded-md border border-zinc-800">
          {course.progress}%
        </div>
      </div>

      <div className="relative z-10">
        <h3 className="text-xl font-bold text-zinc-100 mb-6 group-hover:text-indigo-200 transition-colors duration-300">
          {course.title}
        </h3>
        
        <div className="w-full bg-zinc-800 rounded-full h-2 overflow-hidden shadow-inner relative">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progress / 100 }}
            transition={{ duration: 1.2, type: "spring", bounce: 0 }}
            style={{ originX: 0 }}
            className="h-full w-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
          />
        </div>
      </div>
      
      {/* Hover glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-transparent to-violet-500/0 group-hover:from-indigo-500/10 group-hover:to-violet-500/5 transition-all duration-500 pointer-events-none"></div>
    </motion.article>
  );
}
