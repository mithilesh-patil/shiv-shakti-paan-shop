"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Leaf, Sparkles } from "lucide-react";
import { PAAN_MENU } from "@/data/menu";
import { T } from "./T";

const CATEGORIES = [
  "All",
  "Classic Paan",
  "Meetha Specials",
  "Mava & Sopari",
];

const CATEGORY_GU = {
  All: "બધું",
  "Classic Paan": "ક્લાસિક પાન",
  "Meetha Specials": "મીઠા સ્પેશિયલ",
  "Mava & Sopari": "માવો અને સોપારી",
};

export function PaanMenuSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? PAAN_MENU
      : PAAN_MENU.filter((item) => item.category === activeCategory);

  return (
    <section
      id="paan-menu"
      className="relative overflow-hidden bg-[#06100b] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        {/* Authentic Paan & Mava Spotlight Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="relative mb-16 overflow-hidden rounded-3xl border border-[#d4af37]/30 bg-[#040806]"
        >
          <div className="grid items-center lg:grid-cols-12">
            <div className="relative h-64 overflow-hidden sm:h-80 lg:col-span-6 lg:h-[340px]">
              <Image
                src="/images/paan/sada-paan.webp"
                alt="Fresh Calcutta Sada Paan, Meetha Paan and Surat Mava"
                fill
                quality={90}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040806] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#040806]" />
            </div>

            <div className="p-7 sm:p-10 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <Leaf className="h-3.5 w-3.5" />{" "}
                  <T hi="Calcutta & Banarasi Patte" gu="કલકત્તી અને બનારસી પાન" />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d4af37]/20 px-3 py-1 text-xs font-semibold text-[#fde68a]">
                  <Sparkles className="h-3.5 w-3.5" />{" "}
                  <T hi="Vagdiya & 138 Padika Mava" gu="વગડિયા અને ૧૩૮ પડીકા માવો" />
                </span>
              </div>
              <h3 className="font-display mt-4 text-3xl font-bold text-white sm:text-4xl">
                <T
                  hi={<>Shuddh Swaad.{" "}<span className="text-gold-shimmer">Purani Parampara.</span></>}
                  gu={<>શુદ્ધ સ્વાદ.{" "}<span className="text-gold-shimmer">જૂની પરંપરા.</span></>}
                />
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                <T
                  hi={
                    <>
                      Subah 7 baje se raat 11 baje tak taza{" "}
                      <strong className="text-white">
                        Calcutta &amp; Banarasi Sada Paan
                      </strong>{" "}
                      (Ratna 320, Jagat, Baghban 138, Baghban 69, Baba 120 ya Plain),{" "}
                      <strong className="text-white">Bina Tambakhu Meetha Paan</strong>
                      , <strong className="text-white">Vagdiya / 138 Padika / Meetha Mava</strong> aur{" "}
                      <strong className="text-white">Katri, Sekeli, Kaccha Tukda &amp; Nagpuri Sopari</strong>.
                    </>
                  }
                  gu={
                    <>
                      સવારે 7 થી રાત્રે 11 સુધી તાજાં{" "}
                      <strong className="text-white">
                        કલકત્તી અને બનારસી સાદા પાન
                      </strong>{" "}
                      (રત્ના ૩૨૦, જગત, બાઘબાન ૧૩૮, બાઘબાન ૬૯, બાબા ૧૨૦ અથવા પ્લેન),{" "}
                      <strong className="text-white">તમાકુ વગરનું મીઠું પાન</strong>
                      , <strong className="text-white">વગડિયા / ૧૩૮ પડીકા / મીઠો માવો</strong> અને{" "}
                      <strong className="text-white">કતરી, શેકેલી, કાચા ટુકડા અને નાગપુરી સોપારી</strong>.
                    </>
                  }
                />
              </p>
            </div>
          </div>
        </motion.div>

        {/* Menu Header + Filter Tabs */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.28em] text-emerald-300 uppercase">
              <T hi="Roz Ke Taaze Special" gu="રોજના તાજાં સ્પેશિયલ" />
            </p>
            <h2 className="font-display mt-2 text-4xl font-bold text-white sm:text-5xl">
              <T
                hi={<>Paan, Mava &amp;{" "}<span className="text-gold-shimmer">Sopari Ki Duniya</span></>}
                gu={<>પાન, માવો અને{" "}<span className="text-gold-shimmer">સોપારીની દુનિયા</span></>}
              />
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 sm:flex-nowrap sm:rounded-full shrink-0">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                    isActive ? "text-black" : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="paan-category-pill"
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 28,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f6e27a]"
                    />
                  )}
                  <span className="relative z-10">
                    <T hi={category} gu={CATEGORY_GU[category]} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid with Real Distinct Sample Photos */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              whileHover={{ y: -6 }}
              className="glass-card group relative flex flex-col justify-between overflow-hidden rounded-3xl transition-shadow hover:shadow-[0_18px_45px_rgba(0,0,0,0.55)]"
            >
              <div className="relative h-40 w-full overflow-hidden border-b border-white/10">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  quality={90}
                  sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06100b] via-[#06100b]/25 to-transparent" />
                {item.badge && (
                  <span className="absolute top-3 right-3 rounded-full border border-[#d4af37]/45 bg-black/75 px-2.5 py-1 text-[10px] font-bold text-[#fde68a] uppercase backdrop-blur-md">
                    <T hi={item.badge} gu={item.badgeGu} />
                  </span>
                )}
                <span
                  className="absolute bottom-2.5 left-4 text-[10px] font-semibold tracking-widest uppercase"
                  style={{ color: item.accent }}
                >
                  <T hi={item.category} gu={item.categoryGu} />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    <T hi={item.name} gu={item.nameGu} />
                  </h3>
                  <p className="text-xs text-zinc-400">{item.gujaratiTag}</p>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    <T hi={item.description} gu={item.descriptionGu} />
                  </p>

                  <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-white/8 bg-black/30 p-2.5">
                    {[
                      {
                        label: "Meetha",
                        labelGu: "મીઠાશ",
                        val: item.vibeLevel.sweet,
                        cls: "bg-rose-400",
                      },
                      {
                        label: "Taaza",
                        labelGu: "તાજગી",
                        val: item.vibeLevel.fresh,
                        cls: "bg-emerald-400",
                      },
                      {
                        label: "Swaad",
                        labelGu: "સ્વાદ",
                        val: item.vibeLevel.richness,
                        cls: "bg-amber-400",
                      },
                    ].map((stat) => (
                      <div key={stat.label}>
                        <div className="mb-1 flex justify-between text-[10px] text-zinc-400">
                          <span>
                            <T hi={stat.label} gu={stat.labelGu} />
                          </span>
                          <span>{stat.val}%</span>
                        </div>
                        <div className="h-1 overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${stat.val}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.15 }}
                            className={`h-full rounded-full ${stat.cls}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.ingredients.map((ing, i) => (
                      <span
                        key={ing}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-zinc-300"
                      >
                        <T hi={ing} gu={item.ingredientsGu?.[i]} />
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
                  <span className="font-medium text-emerald-300">
                    <T hi="Aapke Saamne Taaza Banta Hai" gu="તમારી સામે તાજું બને છે" />
                  </span>
                  <span className="text-zinc-400">
                    <T hi="Sirf Dukaan Par" gu="ફક્ત દુકાને" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-zinc-500">
          <T
            hi="Bina tambakhu wala Meetha Paan, Meetha Mava aur Plain Sada milta hai • Tambakhu wale variants bhi milte hain (Ratna 320, Jagat, Baghban 138/69, Baba 120)."
            gu="તમાકુ વગરનું મીઠું પાન, મીઠો માવો અને પ્લેન સાદું મળે છે • તમાકુવાળા વેરિયન્ટ પણ મળે છે (રત્ના ૩૨૦, જગત, બાઘબાન ૧૩૮/૬૯, બાબા ૧૨૦)."
          />
        </p>
      </div>
    </section>
  );
}
