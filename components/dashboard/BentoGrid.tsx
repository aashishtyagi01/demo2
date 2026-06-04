"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export function BentoGrid({ children }: { children: ReactNode }) {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
    >
      {children}
    </motion.section>
  );
}
