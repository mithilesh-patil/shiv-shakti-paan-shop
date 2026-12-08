"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-[#040806]"
        >
          <div className="relative flex flex-col items-center gap-5">
            <motion.img
              src="/logo.webp"
              alt="Shiv Shakti Pan Center logo"
              width={160}
              height={160}
              initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="h-40 w-40 drop-shadow-[0_0_28px_rgba(212,175,55,0.5)]"
            />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-center"
            >
              <p className="font-display text-2xl tracking-[0.22em] text-gold-shimmer uppercase sm:text-3xl">
                Shiv Shakti
              </p>
              <p className="mt-1 text-[11px] tracking-[0.38em] text-emerald-300/70 uppercase">
                Pan Center • Surat
              </p>
              <p className="font-display mt-3 text-base text-[#fde68a]/90 italic">
                Swaad Wahi, Bharosa Wahi
              </p>
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="h-[1px] w-44 origin-left bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
