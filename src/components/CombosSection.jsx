"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { PAIRINGS } from "@/data/menu";
import { T } from "./T";

export function CombosSection() {
  return (
    <section
      id="combos"
      className="relative overflow-hidden bg-[#050b08] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold tracking-[0.28em] text-[#d4af37] uppercase">
            <T hi="Log Hamein Kyun Pasand Karte Hain" gu="લોકોને અમે કેમ ગમીએ છીએ" />
          </p>
          <h2 className="font-display mt-2 text-4xl font-bold text-white sm:text-5xl">
            <T
              hi={<>Dukaan Ki <span className="text-gold-shimmer">Khaas Cheezein</span></>}
              gu={<>દુકાનની <span className="text-gold-shimmer">ખાસ વસ્તુઓ</span></>}
            />
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400">
            <T
              hi="Calcutta Sada, Vagdiya Mava aur Cutting Sopari se lekar chilled Thums Up, Sprite, Hell/Red Bull, Attar, Belts, Cadbury & Balaji Wafers tak — sab ek hi dukaan par."
              gu="કલકત્તા સાદા, વગડિયા માવો અને કટિંગ સોપારીથી લઈને ઠંડી Thums Up, Sprite, Hell/Red Bull, અત્તર, બેલ્ટ, Cadbury અને Balaji વેફર્સ સુધી — બધું એક જ દુકાને."
            />
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {PAIRINGS.map((pairing, idx) => {
            const accentMap = {
              gold: "border-[#d4af37]/35 from-[#d4af37]/15 via-transparent to-transparent",
              cyan: "border-sky-400/35 from-sky-500/15 via-transparent to-transparent",
              emerald:
                "border-emerald-400/35 from-emerald-500/15 via-transparent to-transparent",
            }[pairing.accent];

            return (
              <motion.div
                key={pairing.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className={`glass-card relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-gradient-to-br p-7 ${accentMap}`}
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-[#fde68a] uppercase">
                    <Sparkles className="h-3 w-3" />{" "}
                    <T hi={pairing.badge} gu={pairing.badgeGu} />
                  </span>

                  <h3 className="font-display mt-5 text-2xl font-bold text-white">
                    <T hi={pairing.name} gu={pairing.nameGu} />
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">
                    <T hi={pairing.tagline} gu={pairing.taglineGu} />
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                    {pairing.items.map((entry, i) => (
                      <li
                        key={entry}
                        className="flex items-center gap-2.5 text-sm text-zinc-200"
                      >
                        <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                        <span>
                          <T hi={entry} gu={pairing.itemsGu?.[i]} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                  <span className="font-semibold text-emerald-300">
                    <T hi="Roz Taaza Milta Hai" gu="રોજ તાજું મળે છે" />
                  </span>
                  <span className="text-zinc-400">
                    <T hi="Walk-In Shop" gu="સીધા દુકાને આવો" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
