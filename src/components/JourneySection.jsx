import Image from "next/image";
import { FOUNDED_YEAR, JOURNEY } from "@/data/menu";
import { T } from "./T";
import { WithYears, YearsSince } from "./YearsSince";

export function JourneySection() {
  return (
    <section
      id="journey"
      className="relative overflow-hidden border-t border-white/10 bg-[#050b08] py-24"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-16 text-center">
          <p className="text-xs font-semibold tracking-[0.28em] text-emerald-300 uppercase">
            <T
              hi={`Hamari Kahani · ${FOUNDED_YEAR} Se`}
              gu={`અમારી કહાણી · ${FOUNDED_YEAR} થી`}
            />
          </p>
          <h2 className="font-display mt-2 text-4xl font-bold text-white sm:text-5xl">
            <T
              hi={
                <>
                  <YearsSince /> Saal Ka <span className="text-gold-shimmer">Safar</span>
                </>
              }
              gu={
                <>
                  <YearsSince /> વર્ષની <span className="text-gold-shimmer">સફર</span>
                </>
              }
            />
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
            <T
              hi={
                <>
                  {FOUNDED_YEAR} mein Shri Bhagwan Digambar Patil ne Shivhira Nagar, Navagam
                  (Dindoli) mein ek chhoti si dukaan shuru ki. <YearsSince /> saal baad bhi har
                  paan mein unka pyaar aur aashirwad hai.
                </>
              }
              gu={
                <>
                  {FOUNDED_YEAR}માં શ્રી ભગવાન દિગંબર પાટીલે શિવહીરા નગર, નવાગામ (ડિંડોલી)માં એક
                  નાની દુકાન શરૂ કરી. <YearsSince /> વર્ષ પછી પણ દરેક પાનમાં એમનો પ્રેમ અને આશીર્વાદ છે.
                </>
              }
            />
          </p>
        </div>

        <ol className="relative space-y-14 md:space-y-20">
          {/* timeline spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-[#d4af37]/10 via-[#d4af37]/60 to-[#d4af37]/10 md:left-1/2 md:-translate-x-1/2"
          />

          {JOURNEY.map((step, idx) => {
            const flip = idx % 2 === 1;
            return (
              <li
                key={step.id}
                className="relative grid items-center gap-6 pl-10 md:grid-cols-2 md:gap-16 md:pl-0"
              >
                <span className="absolute top-2 left-0 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-[#d4af37] shadow-[0_0_16px_rgba(212,175,55,0.7)] md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#050b08]" />
                </span>

                <figure
                  className={`group relative overflow-hidden rounded-2xl border bg-black shadow-[0_25px_60px_-20px_rgba(0,0,0,0.9)] ${
                    step.current ? "border-emerald-300/40" : "border-[#d4af37]/25"
                  } ${flip ? "md:order-2" : ""}`}
                >
                  <div className="relative aspect-[3/2]">
                    <Image
                      src={step.image}
                      alt={`${step.title} — Shiv Shakti Pan Center, Shivhira Nagar, Navagam`}
                      fill
                      quality={95}
                      sizes="(min-width: 1152px) 540px, (min-width: 768px) 46vw, 90vw"
                      className={`object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
                        step.current ? "object-[50%_62%]" : ""
                      }`}
                    />
                  </div>
                </figure>

                <div className={flip ? "md:order-1 md:text-right" : ""}>
                  <p
                    className={`text-[11px] font-semibold tracking-[0.2em] uppercase ${
                      step.current ? "text-emerald-300" : "text-[#fde68a]"
                    }`}
                  >
                    <T hi={step.when} gu={step.whenGu} />
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
                    <T hi={step.title} gu={step.titleGu} />
                  </h3>
                  <p
                    className={`mt-2 max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base ${
                      flip ? "md:ml-auto" : ""
                    }`}
                  >
                    <T hi={<WithYears text={step.text} />} gu={<WithYears text={step.textGu} />} />
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
