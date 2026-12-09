"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { CUSTOM_PAAN_OPTIONS } from "@/data/menu";
import { T } from "./T";

export function PaanCraftStage({
  leafName,
  styleId,
  styleName,
  styleEffect,
  previewImage,
  toppings,
  leafNameGu,
  styleNameGu,
}) {
  const [replayCount, setReplayCount] = useState(0);

  // Gujarati names: use props if the parent passes them, else look them up in the data.
  const styleGu =
    styleNameGu ??
    CUSTOM_PAAN_OPTIONS.styles.find((s) => s.id === styleId)?.nameGu;
  const leafGu =
    leafNameGu ??
    CUSTOM_PAAN_OPTIONS.leaves.find((l) => l.name === leafName)?.nameGu;

  const tintOverlay =
    styleEffect === "emerald"
      ? "from-[#041a10]/85 via-emerald-950/35 to-transparent"
      : styleEffect === "mava"
        ? "from-[#1c1004]/85 via-amber-950/35 to-transparent"
        : styleEffect === "spices"
          ? "from-[#071912]/85 via-teal-950/35 to-transparent"
          : "from-[#040806]/90 via-[#040806]/30 to-transparent";

  return (
    <div className="relative my-5 h-60 overflow-hidden rounded-2xl border border-white/15 bg-[#050807] shadow-inner">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${styleId}-${leafName}-${replayCount}`}
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1.02 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={previewImage || "/images/paan/sada-paan.webp"}
            alt={`${styleName} crafted at Shiv Shakti Pan Center`}
            fill
            quality={90}
            sizes="(min-width: 1024px) 420px, 100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className={`absolute inset-0 bg-gradient-to-t ${tintOverlay}`} />

      <div className="absolute top-3 right-3 left-3 z-20 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-3 py-1 text-[10px] font-semibold tracking-wide text-zinc-200 backdrop-blur-md">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          <T hi="Haath Se Taaza Bana" gu="હાથે તાજું બનાવેલું" /> •{" "}
          <T hi={styleName} gu={styleGu} />
        </span>

        <button
          type="button"
          onClick={() => setReplayCount((c) => c + 1)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/45 bg-black/70 px-3 py-1 text-[10px] font-bold text-[#fde68a] backdrop-blur-md transition hover:bg-[#d4af37] hover:text-black cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          <span>
            <T hi="Dobara Dekhiye" gu="ફરી જુઓ" />
          </span>
        </button>
      </div>

      <div className="absolute right-3 bottom-3 left-3 z-20">
        <p className="font-display text-lg font-bold text-white sm:text-xl">
          <T hi={styleName} gu={styleGu} /> • <T hi={leafName} gu={leafGu} />
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {toppings.map((t) => (
            <span
              key={t.id}
              className="rounded-full border border-white/15 bg-black/65 px-2.5 py-0.5 text-[10px] font-medium text-[#fde68a] backdrop-blur-md"
            >
              <T hi={t.name} gu={t.nameGu} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
