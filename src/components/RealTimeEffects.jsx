"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function RealTimeEffects() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX: smoothProgress }}
      aria-hidden="true"
      className="fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#d4af37] via-emerald-400 to-sky-400 shadow-[0_0_12px_rgba(212,175,55,0.65)]"
    />
  );
}
