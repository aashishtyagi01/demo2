"use client";

import * as Icons from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Course } from "@/types";

type Props = {
  course: Course;
};

const variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function CourseCard({ course }: Props) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setProgress(course.progress), 100);
    return () => clearTimeout(t);
  }, [course.progress]);

  const Icon = (Icons[course.icon_name as keyof typeof Icons] as React.ElementType) ?? Icons.Book;

  return (
    <motion.article
      variants={variants}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative col-span-1 flex min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800 bg-[#1a1a1a] p-6 hover:border-indigo-500/50"
    >
      <div className="absolute inset-0 bg-noise opacity-[0.05]" />
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-transparent to-violet-500/0 transition-all duration-500 group-hover:from-indigo-500/10 group-hover:to-violet-500/5 pointer-events-none" />

      <div className="relative z-10 flex items-start justify-between mb-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-800/80 shadow-inner transition-colors duration-300 group-hover:border-indigo-500/30 group-hover:bg-indigo-500/10">
          <Icon className="h-6 w-6 text-zinc-300 transition-colors duration-300 group-hover:text-indigo-400" />
        </div>
        <span className="rounded-md border border-zinc-800 bg-zinc-900/80 px-2 py-1 text-xs font-bold text-zinc-400">
          {course.progress}%
        </span>
      </div>

      <div className="relative z-10">
        <h3 className="mb-6 text-xl font-bold text-zinc-100 transition-colors duration-300 group-hover:text-indigo-200">
          {course.title}
        </h3>
        <div className="relative h-2 w-full overflow-hidden rounded-full bg-zinc-800 shadow-inner">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progress / 100 }}
            transition={{ duration: 1.2, type: "spring", bounce: 0 }}
            style={{ originX: 0 }}
            className="h-full w-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
          />
        </div>
      </div>
    </motion.article>
  );
}
