"use client";

import { Sparkles } from "lucide-react";
import { T } from "./T";

const ITEMS = [
  {
    hi: "Calcutta & Banarasi Sada (Ratna 320, Jagat, Baghban 138/69, Baba 120)",
    gu: "કલકત્તા અને બનારસી સાદા (રત્ના ૩૨૦, જગત, બાઘબાન ૧૩૮/૬૯, બાબા ૧૨૦)",
  },
  { hi: "Vagdiya & 138 Padika Mava", gu: "વગડિયા અને ૧૩૮ પડીકા માવો" },
  { hi: "Meetha Paan & Meetha Mava", gu: "મીઠા પાન અને મીઠો માવો" },
  {
    hi: "Katri, Sekeli, Kaccha Tukda & Nagpuri Sopari",
    gu: "કતરી, શેકેલી, કાચા ટુકડા અને નાગપુરી સોપારી",
  },
  {
    hi: "Thums Up, Sprite & Maaza (Glass, Bottle & Sachet)",
    gu: "Thums Up, Sprite અને Maaza (ગ્લાસ, બોટલ અને પાઉચ)",
  },
  { hi: "Sting, Hell Energy & Red Bull", gu: "Sting, Hell Energy અને Red Bull" },
  {
    hi: "Attar, Denver, Metron London, Belts & Purses",
    gu: "અત્તર, Denver, Metron London, બેલ્ટ અને પર્સ",
  },
  {
    hi: "Cadbury, KitKat, 5 Star, Pulse, Kaju & Balaji Wafers",
    gu: "Cadbury, KitKat, 5 Star, Pulse, કાજુ અને Balaji વેફર્સ",
  },
  {
    hi: "Vimal, Karamchand, Tansen, Rajnigandha, Baba, Naurat, Bidis & Cigarettes",
    gu: "Vimal, Karamchand, Tansen, Rajnigandha, Baba, Naurat, બીડી અને સિગારેટ",
  },
];

export function MarqueeStrip() {
  return (
    <div className="relative overflow-hidden border-y border-[#d4af37]/20 bg-[#07150f] py-3.5">
      <div className="animate-marquee-left items-center gap-8">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <div key={`${item.hi}-${idx}`} className="flex items-center gap-8">
            <span className="font-display text-lg font-semibold tracking-wider text-zinc-200 uppercase sm:text-xl">
              <T hi={item.hi} gu={item.gu} />
            </span>
            <Sparkles className="h-4 w-4 shrink-0 text-[#d4af37]" />
          </div>
        ))}
      </div>
    </div>
  );
}
