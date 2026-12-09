"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { T } from "./T";

// Auto-rotating crossfade slider for small cards.
// slides: [{ src, alt, label?, labelGu? }]
export function ImageSlider({
  slides,
  interval = 2800,
  sizes = "(min-width: 1024px) 288px, (min-width: 640px) 50vw, 100vw",
  fit = "cover",
  className = "",
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      interval
    );
    return () => clearInterval(id);
  }, [slides.length, interval]);

  const slide = slides[index];

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.src}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            quality={90}
            sizes={sizes}
            className={fit === "contain" ? "object-contain" : "object-cover"}
          />
        </motion.div>
      </AnimatePresence>

      {slide.label && (
        <AnimatePresence mode="wait">
          <motion.span
            key={slide.label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
            className="absolute right-3 bottom-3 z-30 rounded-full bg-black/70 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md"
          >
            <T hi={slide.label} gu={slide.labelGu} />
          </motion.span>
        </AnimatePresence>
      )}

      <div className="absolute bottom-2 left-3 z-30 flex gap-1">
        {slides.map((s, i) => (
          <span
            key={s.src}
            className={`h-1 rounded-full transition-all duration-500 ${
              i === index ? "w-4 bg-white" : "w-1.5 bg-white/45"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
