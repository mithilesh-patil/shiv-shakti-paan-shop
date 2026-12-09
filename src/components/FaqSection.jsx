import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/menu";
import { T } from "./T";

// Uses native <details> so it works without JavaScript and Google can read every answer.
export function FaqSection() {
  return (
    <section
      id="faq"
      className="relative scroll-mt-20 border-t border-white/10 bg-[#040806] py-24"
    >
      <div className="mx-auto max-w-3xl px-5">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold tracking-[0.28em] text-emerald-300 uppercase">
            <T hi="Aapke Sawaal" gu="તમારા સવાલ" />
          </p>
          <h2 className="font-display mt-2 text-4xl font-bold text-white sm:text-5xl">
            <T
              hi={
                <>
                  Surat Ki <span className="text-gold-shimmer">Paan Shop</span> — FAQ
                </>
              }
              gu={
                <>
                  સુરતની <span className="text-gold-shimmer">પાનની દુકાન</span> — FAQ
                </>
              }
            />
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400">
            <T
              hi="Navagam, Dindoli ki Shiv Shakti Pan Center ke baare mein jo log aksar poochte hain."
              gu="નવાગામ, ડિંડોલીના શિવ શક્તિ પાન સેન્ટર વિશે લોકો વારંવાર પૂછે છે તે સવાલ."
            />
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <details
              key={faq.q}
              open={idx === 0}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] transition-colors open:border-[#d4af37]/40 open:bg-[#d4af37]/[0.06]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white sm:text-base [&::-webkit-details-marker]:hidden">
                <h3>
                  <T hi={faq.q} gu={faq.qGu} />
                </h3>
                <ChevronDown className="h-5 w-5 shrink-0 text-[#d4af37] transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-zinc-300">
                <T hi={faq.a} gu={faq.aGu} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
