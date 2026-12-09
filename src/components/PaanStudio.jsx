"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Leaf, MapPin } from "lucide-react";
import { CUSTOM_PAAN_OPTIONS, SHOP_INFO } from "@/data/menu";
import { PaanCraftStage } from "./PaanCraftStage";
import { T } from "./T";

export function PaanStudio() {
  const [selectedLeaf, setSelectedLeaf] = useState(CUSTOM_PAAN_OPTIONS.leaves[0]);
  const [selectedStyle, setSelectedStyle] = useState(
    CUSTOM_PAAN_OPTIONS.styles[0]
  );
  const [selectedToppings, setSelectedToppings] = useState([
    "ratna-320",
    "katri-sekeli",
  ]);

  const toggleTopping = (id) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeToppings = useMemo(
    () =>
      CUSTOM_PAAN_OPTIONS.toppings.filter((t) =>
        selectedToppings.includes(t.id)
      ),
    [selectedToppings]
  );

  const tasteMetrics = useMemo(() => {
    const sweet = Math.min(
      100,
      selectedStyle.sweet +
        activeToppings.reduce((acc, t) => acc + t.sweet, 0)
    );
    const fresh = Math.min(
      100,
      selectedStyle.fresh +
        activeToppings.reduce((acc, t) => acc + t.fresh, 0)
    );
    const richness = Math.min(
      100,
      selectedStyle.richness +
        activeToppings.reduce((acc, t) => acc + t.richness, 0)
    );
    return { sweet, fresh, richness };
  }, [selectedStyle, activeToppings]);

  const auraTheme = useMemo(() => {
    switch (selectedStyle.effect) {
      case "mava":
        return {
          glow: "from-amber-500/30 via-orange-900/20 to-transparent",
          border: "border-amber-400/40",
          badge: "bg-amber-500/20 text-amber-200",
          label: "Vagdiya & 138 Padika Mava",
          labelGu: "વગડિયા અને ૧૩૮ પડીકા માવો",
        };
      case "spices":
        return {
          glow: "from-rose-500/25 via-emerald-800/20 to-transparent",
          border: "border-rose-400/35",
          badge: "bg-rose-500/20 text-rose-200",
          label: "Banarasi Sada Parampara",
          labelGu: "બનારસી સાદા પરંપરા",
        };
      case "emerald":
        return {
          glow: "from-emerald-400/30 via-teal-600/20 to-transparent",
          border: "border-emerald-400/35",
          badge: "bg-emerald-500/20 text-emerald-200",
          label: "Kadak Calcutta Sada",
          labelGu: "કડક કલકત્તા સાદા",
        };
      default:
        return {
          glow: "from-[#d4af37]/35 via-emerald-700/20 to-transparent",
          border: "border-[#d4af37]/40",
          badge: "bg-[#d4af37]/20 text-[#fde68a]",
          label: "Shuddh Gulab Gulkand",
          labelGu: "શુદ્ધ ગુલાબ ગુલકંદ",
        };
    }
  }, [selectedStyle]);

  return (
    <section
      id="studio"
      className="relative overflow-x-clip bg-[#050b08] py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-40" />

      <div className="relative z-10 mx-auto max-w-6xl px-5">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.28em] text-[#d4af37] uppercase">
              <T hi="Apna Paan Khud Banaiye" gu="તમારું પાન જાતે બનાવો" />
            </p>
            <h2 className="font-display mt-2 text-4xl font-bold text-white sm:text-5xl">
              <T
                hi={<>Apni Pasand Ka{" "}<span className="text-gold-shimmer">Paan, Mava &amp; Sopari</span></>}
                gu={<>તમારી પસંદનાં{" "}<span className="text-gold-shimmer">પાન, માવો અને સોપારી</span></>}
              />
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            <T
              hi="Dekhiye hamari dukaan par kaun-kaun se patte, mava, sopari (Katri, Sekeli, Kaccha Tukda, Nagpuri) aur blends milte hain."
              gu="જુઓ અમારી દુકાને કયાં કયાં પાન, માવો, સોપારી (કતરી, શેકેલી, કાચા ટુકડા, નાગપુરી) અને બ્લેન્ડ મળે છે."
            />
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-7 lg:col-span-7">
            <div className="glass-card rounded-3xl p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-bold tracking-[0.2em] text-emerald-300 uppercase">
                  01 / <T hi="Patta Chuniye" gu="પાન પસંદ કરો" />
                </span>
                <span className="text-xs text-zinc-400">
                  <T hi="Roz taaze patte aur mava" gu="રોજ તાજાં પાન અને માવો" />
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {CUSTOM_PAAN_OPTIONS.leaves.map((leaf) => {
                  const active = leaf.id === selectedLeaf.id;
                  return (
                    <button
                      key={leaf.id}
                      type="button"
                      onClick={() => setSelectedLeaf(leaf)}
                      className={`relative rounded-2xl border p-4 text-left transition cursor-pointer ${
                        active
                          ? "border-[#d4af37] bg-[#d4af37]/12 shadow-[0_0_24px_rgba(212,175,55,0.18)]"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25"
                      }`}
                    >
                      <span
                        className="block h-3 w-3 rounded-full"
                        style={{ backgroundColor: leaf.color }}
                      />
                      <p className="mt-2.5 text-sm font-bold text-white">
                        <T hi={leaf.name} gu={leaf.nameGu} />
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-400">
                        <T hi={leaf.note} gu={leaf.noteGu} />
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="glass-card rounded-3xl p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-bold tracking-[0.2em] text-emerald-300 uppercase">
                  02 / <T hi="Paan ya Mava Ka Type" gu="પાન કે માવાનો પ્રકાર" />
                </span>
                <span className="text-xs text-zinc-400">
                  <T hi="Sada, Meetha, Vagdiya ya Padika Mava" gu="સાદા, મીઠા, વગડિયા કે પડીકા માવો" />
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {CUSTOM_PAAN_OPTIONS.styles.map((style) => {
                  const active = style.id === selectedStyle.id;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setSelectedStyle(style)}
                      className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                        active
                          ? "border-[#fde68a] bg-gradient-to-r from-[#d4af37]/25 to-emerald-900/50 text-[#fde68a]"
                          : "border-white/12 bg-white/[0.03] text-zinc-300 hover:border-white/30"
                      }`}
                    >
                      <Leaf className="h-3.5 w-3.5 text-emerald-400" />
                      <span>
                        <T hi={style.name} gu={style.nameGu} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="glass-card rounded-3xl p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-bold tracking-[0.2em] text-emerald-300 uppercase">
                  03 / <T hi="Blend, Sopari aur Masala" gu="બ્લેન્ડ, સોપારી અને મસાલો" />
                </span>
                <span className="text-xs text-zinc-400">
                  <T hi="Apni pasand ke blend chuniye" gu="તમારી પસંદના બ્લેન્ડ પસંદ કરો" />
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {CUSTOM_PAAN_OPTIONS.toppings.map((topping) => {
                  const checked = selectedToppings.includes(topping.id);
                  return (
                    <button
                      key={topping.id}
                      type="button"
                      onClick={() => toggleTopping(topping.id)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-left text-xs transition cursor-pointer ${
                        checked
                          ? "border-emerald-400/60 bg-emerald-500/15 text-white"
                          : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25"
                      }`}
                    >
                      <span className="font-semibold">
                        <T hi={topping.name} gu={topping.nameGu} />
                      </span>
                      <div
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          checked
                            ? "border-emerald-400 bg-emerald-400 text-black"
                            : "border-white/20"
                        }`}
                      >
                        {checked && <Check className="h-3 w-3 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className={`glass-card sticky top-24 overflow-hidden rounded-3xl border p-6 sm:p-7 ${auraTheme.border}`}
            >
              <motion.div
                key={selectedStyle.id}
                initial={{ opacity: 0.3, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className={`pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-gradient-to-br blur-3xl ${auraTheme.glow}`}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider uppercase ${auraTheme.badge}`}
                  >
                    <T hi={auraTheme.label} gu={auraTheme.labelGu} />
                  </span>
                  <span className="font-mono-price text-xs text-zinc-400">
                    <T hi="AAPKA PAAN" gu="તમારું પાન" />
                  </span>
                </div>

                <PaanCraftStage
                  leafName={selectedLeaf.name}
                  leafColor={selectedLeaf.color}
                  styleId={selectedStyle.id}
                  styleName={selectedStyle.name}
                  styleEffect={selectedStyle.effect}
                  previewImage={selectedStyle.image || selectedLeaf.image}
                  toppings={activeToppings}
                />

                <div className="space-y-3">
                  {[
                    {
                      label: "Mithaas",
                      labelGu: "મીઠાશ",
                      value: tasteMetrics.sweet,
                      barClass: "from-rose-500 to-amber-300",
                    },
                    {
                      label: "Taazgi",
                      labelGu: "તાજગી",
                      value: tasteMetrics.fresh,
                      barClass: "from-emerald-400 to-teal-300",
                    },
                    {
                      label: "Swaad",
                      labelGu: "ભરપૂર સ્વાદ",
                      value: tasteMetrics.richness,
                      barClass: "from-amber-500 to-yellow-300",
                    },
                  ].map((meter) => (
                    <div key={meter.label}>
                      <div className="mb-1 flex justify-between text-xs">
                        <span className="text-zinc-300">
                          <T hi={meter.label} gu={meter.labelGu} />
                        </span>
                        <span className="font-mono-price text-zinc-400">
                          {meter.value}%
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={false}
                          animate={{ width: `${meter.value}%` }}
                          transition={{
                            type: "spring",
                            stiffness: 120,
                            damping: 18,
                          }}
                          className={`h-full rounded-full bg-gradient-to-r ${meter.barClass}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <div>
                    <p className="text-xs font-semibold text-emerald-300">
                      <T hi="Dukaan Par Taaza Banta Hai" gu="દુકાને તાજું બને છે" />
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      <T hi="Navagam, Dindoli Rd, Surat" gu="નવાગામ, ડિંડોલી રોડ, સુરત" />
                    </p>
                  </div>

                  <a
                    href={SHOP_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#d4af37] to-[#f6e27a] px-5 py-3 text-xs font-bold text-black shadow-[0_0_25px_rgba(212,175,55,0.3)] transition hover:scale-[1.03]"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>
                      <T hi="Visit Shop" gu="દુકાને આવો" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
