"use client";

import { Sparkles } from "lucide-react";

const ITEMS = [
  "Calcutta & Banarasi Sada (Ratna 320, Jagat, Baghban 138/69, Baba 120)",
  "Vagdiya & 138 Padika Mava",
  "Meetha Paan & Meetha Mava",
  "Katri, Sekeli, Kaccha Tukda & Nagpuri Sopari",
  "Thums Up, Sprite & Maaza (Glass, Bottle & Sachet)",
  "Sting, Hell Energy & Red Bull",
  "Attar, Denver, Metron London, Belts & Purses",
  "Cadbury, KitKat, 5 Star, Pulse, Kaju & Balaji Wafers",
  "Vimal, Karamchand, Tansen, Rajnigandha, Baba, Naurat, Bidis & Cigarettes",
];

export function MarqueeStrip() {
  return (
    <div className="relative overflow-hidden border-y border-[#d4af37]/20 bg-[#07150f] py-3.5">
      <div className="animate-marquee-left items-center gap-8">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-display text-lg font-semibold tracking-wider text-zinc-200 uppercase sm:text-xl">
              {item}
            </span>
            <Sparkles className="h-4 w-4 shrink-0 text-[#d4af37]" />
          </div>
        ))}
      </div>
    </div>
  );
}
