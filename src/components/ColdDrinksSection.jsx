"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Snowflake } from "lucide-react";
import { COLD_DRINKS } from "@/data/menu";
import { FizzCanvas } from "./FizzCanvas";
import { T } from "./T";

export function ColdDrinksSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDrink = COLD_DRINKS[activeIndex];

  return (
    <section
      id="cold-bar"
      className="relative overflow-hidden bg-[#04090c] py-24 sm:py-28"
    >
      <motion.div
        animate={{ backgroundColor: activeDrink.glowRgba }}
        transition={{ duration: 0.7 }}
        className="pointer-events-none absolute top-1/4 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full blur-[160px]"
      />

      <FizzCanvas
        mode="fizz-bubbles"
        color={activeDrink.themeColor}
        density={28}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.28em] text-sky-300 uppercase">
              <Snowflake className="h-3.5 w-3.5" />{" "}
              <T
                hi="Glass • PET Bottle • Sachet • Can"
                gu="કાચ • PET બોટલ • સેશે • કેન"
              />
            </p>
            <h2 className="font-display mt-2 text-4xl font-bold text-white sm:text-5xl">
              <T hi="Thande & Energy Drinks —" gu="ઠંડા અને એનર્જી ડ્રિંક્સ —" />{" "}
              <span className="bg-gradient-to-r from-red-400 via-emerald-300 to-sky-300 bg-clip-text text-transparent">
                Thums Up, Sprite, Hell &amp; Red Bull
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-xs text-zinc-400 sm:text-sm">
            <T
              hi="Glass bottle, PET bottle, tetra pack, cold drink sachet aur sasti se premium energy drinks — sab ekdum thande milte hain."
              gu="કાચની બોટલ, PET બોટલ, ટેટ્રા પેક, કોલ્ડ ડ્રિંક સેશે અને સસ્તાથી પ્રીમિયમ એનર્જી ડ્રિંક્સ — બધું એકદમ ઠંડું મળે છે."
            />
          </p>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="glass-card relative overflow-hidden rounded-3xl border-white/15 p-6 sm:p-8 lg:col-span-7">
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${activeDrink.gradientClass}`}
            />

            <div className="relative z-10 grid items-center gap-6 sm:grid-cols-12">
              <div className="relative h-80 overflow-hidden rounded-2xl border border-white/15 bg-[#f1ede5] sm:col-span-5 sm:h-96">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDrink.image}
                    initial={{ opacity: 0.4, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.35 }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activeDrink.image}
                      alt={activeDrink.name}
                      fill
                      quality={90}
                      sizes="(min-width: 640px) 320px, 90vw"
                      className="object-contain px-2 pt-8 pb-16"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-black/45 to-transparent" />
                <span className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-black/65 px-2.5 py-1 text-[10px] font-bold text-sky-300 uppercase backdrop-blur-md">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-400" />
                  <T hi="Baraf Jaisa Thanda" gu="બરફ જેવું ઠંડું" />
                </span>
                <div className="absolute right-3 bottom-3 left-3 z-30 rounded-xl bg-black/65 px-3 py-2 backdrop-blur-md">
                  <p className="text-[11px] font-semibold text-sky-300 uppercase">
                    <T hi="Chiller Mein Ready" gu="ચિલરમાં તૈયાર" />
                  </p>
                  <p className="text-xs text-zinc-200">
                    <T
                      hi="Glass, Bottle, Sachet & Can"
                      gu="કાચ, બોટલ, સેશે અને કેન"
                    />
                  </p>
                </div>
              </div>

              <div className="sm:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDrink.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28 }}
                  >
                    {activeDrink.badge && (
                      <span
                        className="inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase"
                        style={{
                          backgroundColor: `${activeDrink.themeColor}28`,
                          color: activeDrink.themeColor,
                        }}
                      >
                        <T hi={activeDrink.badge} gu={activeDrink.badgeGu} />
                      </span>
                    )}

                    <h3 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">
                      <T hi={activeDrink.name} gu={activeDrink.nameGu} />
                    </h3>
                    <p className="mt-1 text-xs font-medium tracking-wider text-zinc-300 uppercase">
                      <T
                        hi={activeDrink.subtitle}
                        gu={activeDrink.subtitleGu}
                      />
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-200">
                      <T
                        hi={activeDrink.description}
                        gu={activeDrink.descriptionGu}
                      />
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {activeDrink.notes.map((note, i) => (
                        <span
                          key={note}
                          className="rounded-full border border-white/15 bg-black/35 px-3 py-1 text-xs text-zinc-200"
                        >
                          <T hi={note} gu={activeDrink.notesGu?.[i]} />
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 border-t border-white/15 pt-5">
                      <p className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                        <T hi="Dukaan Par Kya Milta Hai" gu="દુકાને શું મળે છે" />
                      </p>
                      <p
                        className="mt-1 text-sm font-bold"
                        style={{ color: activeDrink.themeColor }}
                      >
                        <T
                          hi={activeDrink.sizesAvailable}
                          gu={activeDrink.sizesAvailableGu}
                        />
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 lg:col-span-5">
            {COLD_DRINKS.map((drink, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <motion.button
                  key={drink.id}
                  type="button"
                  whileHover={{ x: 4 }}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex items-center justify-between rounded-2xl border p-4 text-left transition cursor-pointer ${
                    isSelected
                      ? "border-white/35 bg-white/[0.09] shadow-lg"
                      : "border-white/10 bg-white/[0.025] hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full shadow-[0_0_12px_currentColor]"
                      style={{
                        backgroundColor: drink.themeColor,
                        color: drink.themeColor,
                      }}
                    />
                    <div>
                      <p className="text-sm font-bold text-white">
                        <T hi={drink.name} gu={drink.nameGu} />
                      </p>
                      <p className="text-xs text-zinc-400">
                        <T hi={drink.subtitle} gu={drink.subtitleGu} />
                      </p>
                    </div>
                  </div>
                  <span className="ml-3 shrink-0 rounded-full bg-white/[0.06] px-2.5 py-1 text-[10px] font-semibold text-sky-300">
                    <T hi="Thanda" gu="ઠંડું" />
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
