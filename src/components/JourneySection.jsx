import Image from "next/image";
import { JOURNEY } from "@/data/menu";

export function JourneySection() {
  return (
    <section
      id="journey"
      className="relative overflow-hidden border-t border-white/10 bg-[#050b08] py-24"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold tracking-[0.28em] text-emerald-300 uppercase">
            Hamari Kahani
          </p>
          <h2 className="font-display mt-2 text-4xl font-bold text-white sm:text-5xl">
            30 Saal Ka <span className="text-gold-shimmer">Safar</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400">
            30 saal se zyada se Navagam, Dindoli mein — ek hi jagah, ek hi
            parivaar.
          </p>
        </div>

        <ol className="relative grid gap-10 md:grid-cols-3 md:gap-6">
          {/* connecting line */}
          <div
            aria-hidden="true"
            className="absolute top-[7px] right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-[#d4af37]/10 via-[#d4af37]/60 to-[#d4af37]/10 md:block"
          />

          {JOURNEY.map((step, idx) => (
            <li key={step.id} className="relative flex flex-col items-center text-center">
              <span className="relative z-10 mb-6 flex h-4 w-4 items-center justify-center rounded-full bg-[#d4af37] shadow-[0_0_16px_rgba(212,175,55,0.7)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#050b08]" />
              </span>

              <figure className="group relative w-full max-w-sm overflow-hidden rounded-3xl border border-[#d4af37]/25 bg-black">
                <div className="relative aspect-[3/4]">
                  <Image
                    src={step.image}
                    alt={`${step.title} — Shiv Shakti Pan Center`}
                    fill
                    sizes="(min-width: 768px) 33vw, 90vw"
                    className={`object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
                      idx < JOURNEY.length - 1 ? "sepia-[.35]" : ""
                    }`}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-left">
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#fde68a] uppercase">
                    {step.year ?? step.when}
                  </p>
                  <p className="font-display mt-1 text-2xl font-bold text-white">
                    {step.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                    {step.text}
                  </p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
