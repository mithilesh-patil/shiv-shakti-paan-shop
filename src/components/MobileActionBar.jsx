import { MapPin, Phone } from "lucide-react";
import { SHOP_INFO } from "@/data/menu";
import { WhatsAppIcon } from "./WhatsAppIcon";

const mainNumber = SHOP_INFO.phones[0].replace(/\D/g, "").replace(/^0/, "");
const greeting = encodeURIComponent(
  `Namaste ${SHOP_INFO.name}! Mujhe aapki shop ke baare mein poochna tha.`
);

// Always-visible Call / WhatsApp / Directions bar on phones and tablets.
export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-[#0b1711]/95 p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] shadow-[0_-10px_40px_rgba(0,0,0,0.6)] backdrop-blur-md lg:hidden"
    >
      <a
        href={`tel:+91${mainNumber}`}
        className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-2 text-[11px] font-bold text-sky-300 active:bg-sky-500/15"
      >
        <Phone className="h-5 w-5" />
        Call
      </a>
      <a
        href={`https://wa.me/91${mainNumber}?text=${greeting}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-emerald-500 py-2 text-[11px] font-bold text-black active:bg-emerald-400"
      >
        <WhatsAppIcon className="h-5 w-5" />
        WhatsApp
      </a>
      <a
        href={SHOP_INFO.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-2 text-[11px] font-bold text-[#fde68a] active:bg-[#d4af37]/15"
      >
        <MapPin className="h-5 w-5" />
        Directions
      </a>
    </nav>
  );
}
