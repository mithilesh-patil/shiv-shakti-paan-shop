"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, ShoppingBag, Sparkles } from "lucide-react";
import { ESSENTIALS_MENU } from "@/data/menu";

const CATEGORIES = [
  "All",
  "Attar & Perfumes",
  "Belts & Purses",
  "Chocolates & Balaji",
  "Bidi & Cigarette",
];

export function EssentialsSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? ESSENTIALS_MENU
      : ESSENTIALS_MENU.filter((item) => item.category === activeCategory);

  return (
    <section
      id="store"
      className="relative overflow-hidden bg-[#060d09] py-28 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-12 flex flex-col justify-between gap-6">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.28em] text-[#d4af37] uppercase">
              <ShoppingBag className="h-3.5 w-3.5" /> Dukaan Ka Poora Saman
            </p>
            <h2 className="font-display mt-2 text-4xl font-bold text-white sm:text-5xl">
              Attar, Perfume, Belt,{" "}
              <span className="text-gold-shimmer">
                Cadbury, Balaji &amp; Bidi-Cigarette
              </span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
              Attar, Denver &amp; Metron London perfume, leather belt &amp;
              purse, Cadbury Dairy Milk / KitKat / 5 Star, Pulse &amp; Mango
              Bite, Balaji Wafers, aur Pan Masala, Tambakhu, Bidi &amp;
              Cigarette — sab kuch ek hi saaf-suthri dukaan par.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 self-start rounded-2xl border border-white/10 bg-white/[0.03] p-1.5">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                    isActive ? "text-black" : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="essentials-category-pill"
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 28,
                      }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#f6e27a]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Long-type Expanded Card Grid with Taller Product Photography */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              whileHover={{ y: -5 }}
              className="glass-card group relative flex flex-col justify-between overflow-hidden rounded-3xl"
            >
              {/* Tall Product Image Header */}
              <div className="relative h-56 w-full overflow-hidden border-b border-white/10">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060d09] via-[#060d09]/25 to-transparent" />
                {item.badge && (
                  <span className="absolute top-3 right-3 rounded-full border border-[#d4af37]/45 bg-black/80 px-3 py-1 text-[10px] font-bold text-[#fde68a] uppercase backdrop-blur-md">
                    {item.badge}
                  </span>
                )}
                <span
                  className="absolute bottom-3 left-4 text-[10px] font-semibold tracking-widest uppercase"
                  style={{ color: item.accent }}
                >
                  {item.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {item.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Dukaan Par Milta Hai
                  </span>
                  <span className="text-zinc-400">7 AM – 11 PM</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-2 text-center text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
            <span>
              Sabhi products 100% original aur fresh stock — Navagam, Dindoli wali dukaan par
              aakar zaroor dekhiye.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
