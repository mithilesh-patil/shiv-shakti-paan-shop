"use client";

import Image from "next/image";
import { Clock, ExternalLink, MapPin, Phone, Star } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { REVIEWS, SHOP_INFO } from "@/data/menu";
import { CurrentYear } from "./CurrentYear";
import { JourneySection } from "./JourneySection";
import { T } from "./T";
import { YearsSince } from "./YearsSince";

const SHOP_NAME_GU = "શિવ શક્તિ પાન સેન્ટર";
const ADDRESS_GU =
  "દુકાન નં. 4, શિવહીરા નગર, નવાગામ, ડિંડોલી રોડ, મહાદેવ મંદિર પાસે, સુરત, ગુજરાત 394210";
const AREA_GU = {
  Navagam: "નવાગામ",
  Dindoli: "ડિંડોલી",
  Udhana: "ઉધના",
  Godadara: "ગોડાદરા",
  Limbayat: "લિંબાયત",
  Pandesara: "પાંડેસરા",
  Bhestan: "ભેસ્તાન",
  "Parvat Patiya": "પરવટ પાટિયા",
  Kharwasa: "ખરવાસા",
  Surat: "સુરત",
};

export function ReviewsAndFooter() {
  const whatsappGreeting = encodeURIComponent(
    `Namaste ${SHOP_INFO.name}! Mujhe aapki shop ke baare mein poochna tha.`
  );

  return (
    <>
      <section
        id="our-shop"
        className="relative overflow-hidden border-t border-white/10 bg-[#040806] py-24 sm:py-28"
      >
        {/* Ambient glow */}
        <div className="pointer-events-none absolute top-1/3 -left-40 h-[480px] w-[480px] rounded-full bg-[#d4af37]/10 blur-[140px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-emerald-600/10 blur-[140px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 lg:grid-cols-12 lg:gap-14">
          {/* Photo collage */}
          <div className="relative mx-auto w-full max-w-md pb-[30%] lg:col-span-6 lg:max-w-none lg:pr-10">
            <div className="rounded-[2rem] bg-gradient-to-br from-[#f6e27a]/70 via-[#d4af37]/30 to-transparent p-[1.5px] shadow-[0_30px_80px_-20px_rgba(212,175,55,0.35)]">
              <figure className="relative aspect-[2/3] overflow-hidden rounded-[calc(2rem-1.5px)] bg-black">
                <Image
                  src="/images/shop/shop-front-hd.webp"
                  alt={`${SHOP_INFO.name} shop front decorated with marigold garlands`}
                  fill
                  quality={95}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover object-[50%_20%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <figcaption className="absolute bottom-5 left-5 max-w-[50%]">
                  <p className="text-[10px] font-semibold tracking-[0.25em] text-[#fde68a] uppercase">
                    <T hi="Hamari Asli Dukaan" gu="અમારી અસલી દુકાન" />
                  </p>
                  <p className="font-display mt-1 text-xl leading-tight font-bold text-white sm:text-2xl">
                    <T hi="Shivshakti Pan Center" gu={SHOP_NAME_GU} />
                  </p>
                  <p className="mt-1 text-xs text-zinc-300">
                    <T
                      hi="Shivhira Nagar, Navagam, Surat"
                      gu="શિવહીરા નગર, નવાગામ, સુરત"
                    />
                  </p>
                </figcaption>
              </figure>
            </div>

            {/* Rotating "since 1986" seal */}
            <div className="absolute -top-7 -left-4 h-28 w-28 sm:-left-7 sm:h-32 sm:w-32">
              <svg
                viewBox="0 0 120 120"
                className="absolute inset-0 h-full w-full animate-[spin_22s_linear_infinite]"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="seal-circle"
                    d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
                  />
                </defs>
                <circle
                  cx="60"
                  cy="60"
                  r="59"
                  fill="#060d09"
                  stroke="#d4af37"
                  strokeOpacity="0.6"
                />
                <text
                  className="lang-hi"
                  fill="#fde68a"
                  fontSize="10"
                  fontWeight="600"
                >
                  <textPath
                    href="#seal-circle"
                    textLength="286"
                    lengthAdjust="spacing"
                  >
                    SINCE 1986 • NAVAGAM • DINDOLI • 
                  </textPath>
                </text>
                <text
                  className="lang-gu"
                  lang="gu"
                  fill="#fde68a"
                  fontSize="10"
                  fontWeight="600"
                >
                  <textPath
                    href="#seal-circle"
                    textLength="286"
                    lengthAdjust="spacing"
                  >
                    1986 થી • નવાગામ • ડિંડોલી • 
                  </textPath>
                </text>
              </svg>
              <div className="absolute inset-[22%] flex flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#f6e27a] via-[#d4af37] to-[#a67c1a] text-black shadow-[0_0_30px_rgba(212,175,55,0.5)]">
                <span className="font-display text-2xl leading-none font-bold sm:text-3xl">
                  <YearsSince />
                </span>
                <span className="text-[8px] font-bold tracking-widest uppercase">
                  <T hi="Saal" gu="વર્ષ" />
                </span>
              </div>
            </div>

            {/* Tilted shop photo */}
            <figure className="absolute right-0 bottom-0 w-[42%] rotate-[4deg] rounded-2xl bg-[#f8f5ee] p-2 pb-8 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.8)] transition-transform duration-500 hover:rotate-0 sm:w-[46%]">
              <div className="relative aspect-square overflow-hidden rounded-xl">
                <Image
                  src="/images/shop/shop-counter-hd.webp"
                  alt={`${SHOP_INFO.name} shop with the owners`}
                  fill
                  quality={95}
                  sizes="(min-width: 1024px) 320px, 50vw"
                  className="object-cover object-[50%_35%]"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-2 text-center text-[11px] font-semibold text-zinc-700">
                <T hi="Hamari Shop" gu="અમારી દુકાન" />
              </figcaption>
            </figure>
          </div>

          {/* Story & trust */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.28em] text-emerald-300 uppercase">
              <T
                hi="Navagam, Dindoli Ki Sabse Purani Pan Ki Dukaan"
                gu="નવાગામ, ડિંડોલીની સૌથી જૂની પાનની દુકાન"
              />
            </p>
            <h2 className="font-display mt-3 text-4xl leading-[1.05] font-bold text-white sm:text-5xl">
              <T hi="Hamari Dukaan," gu="અમારી દુકાન," />
              <span className="text-gold-shimmer block">
                <T hi="Aapka Bharosa" gu="તમારો ભરોસો" />
              </span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-zinc-300 sm:text-base">
              <T
                hi="1986 se Shivhira Nagar, Navagam ka sabse purana pan center — Mahadev Temple ke paas, Dindoli Road. Shri Bhagwan Digambar Patil ne shuru kiya tha — aaj bhi wahi bharosa, wahi swaad, aur hum khud shop par milte hain."
                gu="1986 થી શિવહીરા નગર, નવાગામનું સૌથી જૂનું પાન સેન્ટર — મહાદેવ મંદિર પાસે, ડિંડોલી રોડ. શ્રી ભગવાન દિગંબર પાટીલે શરૂ કરી હતી — આજે પણ એ જ ભરોસો, એ જ સ્વાદ, અને અમે જાતે દુકાને મળીએ છીએ."
              />
            </p>

            <blockquote className="mt-7 border-l-2 border-[#d4af37] pl-5">
              <p className="font-display text-xl text-[#fde68a] italic sm:text-2xl">
                &ldquo;
                <T
                  hi="Ek hi family, ek hi shop — teen peedhiyon ke customers."
                  gu="એક જ પરિવાર, એક જ દુકાન — ત્રણ પેઢીના ગ્રાહકો."
                />
                &rdquo;
              </p>
            </blockquote>

            <div className="mt-9 grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] py-5 text-center backdrop-blur-sm">
              {[
                { value: <YearsSince />, label: "Saal ka Bharosa", labelGu: "વર્ષનો ભરોસો" },
                {
                  value: "5.0",
                  label: "Google Rating",
                  labelGu: "Google રેટિંગ",
                  star: true,
                },
                { value: "7–11", label: "Roz Khula", labelGu: "રોજ ખુલ્લું" },
              ].map((stat) => (
                <div key={stat.label} className="px-2">
                  <p className="font-display flex items-center justify-center gap-1 text-3xl font-bold text-white sm:text-4xl">
                    {stat.value}
                    {stat.star && (
                      <Star className="h-5 w-5 fill-[#d4af37] text-[#d4af37]" />
                    )}
                  </p>
                  <p className="mt-1 text-[10px] tracking-wider text-zinc-400 uppercase sm:text-[11px]">
                    <T hi={stat.label} gu={stat.labelGu} />
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={SHOP_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f6e27a] to-[#c79522] px-6 py-3.5 text-sm font-bold text-black shadow-[0_0_30px_rgba(212,175,55,0.35)] transition hover:scale-[1.02]"
              >
                <Star className="h-4 w-4 fill-black" />
                <T hi="Read & Write Reviews" gu="રિવ્યૂ વાંચો અને લખો" />
              </a>
              <a
                href={SHOP_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-zinc-100 transition hover:border-[#d4af37]/60 hover:text-[#fde68a]"
              >
                <MapPin className="h-4 w-4" />
                <T hi="Get Directions" gu="રસ્તો જુઓ" />
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <p className="mt-5 flex items-center gap-2 text-xs text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-emerald-400" />
              <T
                hi={`${SHOP_INFO.timings} • Near Mahadev Temple, Dindoli Rd`}
                gu={`${SHOP_INFO.timingsGu} • મહાદેવ મંદિર પાસે, ડિંડોલી રોડ`}
              />
            </p>
          </div>
        </div>

        {REVIEWS.length > 0 && (
          <div className="animate-marquee-right mt-14 gap-5">
            {[...REVIEWS, ...REVIEWS].map((review, idx) => (
              <div
                key={`${review.name}-${idx}`}
                className="glass-card w-80 shrink-0 rounded-2xl p-5 sm:w-96"
              >
                <div className="mb-3 flex items-center gap-1 text-[#d4af37]">
                  {Array.from({ length: review.rating ?? 5 }).map(
                    (_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-3.5 w-3.5 fill-[#d4af37] text-[#d4af37]"
                      />
                    )
                  )}
                </div>
                <p className="text-sm leading-relaxed text-zinc-200">
                  &ldquo;
                  <T hi={review.quote} gu={review.quoteGu} />
                  &rdquo;
                </p>
                <div className="mt-4 border-t border-white/10 pt-3">
                  <p className="text-xs font-bold text-white">{review.name}</p>
                  <p className="text-[11px] text-zinc-400">
                    <T hi="Google review" gu="Google રિવ્યૂ" />
                    {review.when ? (
                      <>
                        {" • "}
                        <T hi={review.when} gu={review.whenGu} />
                      </>
                    ) : null}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <JourneySection />

      <footer
        id="contact"
        className="relative scroll-mt-24 border-t border-[#d4af37]/20 bg-[#030605] py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="glass-gold rounded-3xl p-6 sm:p-10">
            {/* Brand row + actions */}
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:text-left">
                <Image
                  src="/logo.webp"
                  alt="Shiv Shakti Pan Center logo"
                  width={224}
                  height={224}
                  className="h-28 w-28 shrink-0 drop-shadow-[0_0_18px_rgba(212,175,55,0.4)]"
                />
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.25em] text-[#fde68a] uppercase">
                    <T
                      hi={`Visit Our Shop • ${SHOP_INFO.rating}`}
                      gu="અમારી દુકાને આવો • Google પર 5.0 ★"
                    />
                  </p>
                  <h3 className="font-display mt-1.5 text-3xl font-bold text-white sm:text-4xl">
                    <T hi={SHOP_INFO.name} gu={SHOP_NAME_GU} />
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#fde68a]">
                    <T hi={SHOP_INFO.tagline} gu={SHOP_INFO.taglineGu} />
                  </p>
                </div>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-72 sm:self-center lg:self-auto">
                <a
                  href={`https://wa.me/${SHOP_INFO.whatsappNumber}?text=${whatsappGreeting}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 text-sm font-bold text-black shadow-[0_0_28px_rgba(16,185,129,0.35)] transition hover:bg-emerald-400"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>
                    <T hi="Message on WhatsApp" gu="WhatsApp પર મેસેજ કરો" />
                  </span>
                </a>
                <a
                  href={SHOP_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#d4af37]/15 px-6 text-sm font-semibold text-[#fde68a] transition hover:bg-[#d4af37]/25"
                >
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span>
                    <T hi="Open in Google Maps" gu="Google Maps માં ખોલો" />
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </div>

            {/* Info columns */}
            <div className="mt-8 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              {[
                {
                  icon: MapPin,
                  color: "text-[#d4af37] bg-[#d4af37]/10",
                  title: "Address",
                  titleGu: "સરનામું",
                  body: SHOP_INFO.address,
                  bodyGu: ADDRESS_GU,
                },
                {
                  icon: Clock,
                  color: "text-emerald-400 bg-emerald-400/10",
                  title: "Timings",
                  titleGu: "સમય",
                  body: SHOP_INFO.timings,
                  bodyGu: SHOP_INFO.timingsGu,
                },
                {
                  icon: Phone,
                  color: "text-sky-400 bg-sky-400/10",
                  title: "Call / WhatsApp",
                  titleGu: "કૉલ / WhatsApp",
                  contacts: SHOP_INFO.contacts,
                },
              ].map((info) => (
                <div key={info.title} className="flex items-start gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${info.color}`}
                  >
                    <info.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold tracking-wider text-white uppercase">
                      <T hi={info.title} gu={info.titleGu} />
                    </p>
                    {info.contacts ? (
                      <ul className="mt-2 space-y-2">
                        {info.contacts.map(({ name, nameGu, phone }) => {
                          const digits = phone.replace(/\D/g, "").replace(/^0/, "");
                          return (
                            <li
                              key={phone}
                              className="flex items-center justify-between gap-3"
                            >
                              <span className="min-w-0 leading-tight">
                                <span className="block text-xs font-semibold text-[#fde68a]">
                                  <T hi={name} gu={nameGu} />
                                </span>
                                <span className="font-mono-price text-sm text-zinc-200">
                                  {phone}
                                </span>
                              </span>
                              <span className="flex shrink-0 gap-1.5">
                                <a
                                  href={`tel:+91${digits}`}
                                  aria-label={`Call ${name} ${phone}`}
                                  className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/15 text-sky-300 transition hover:bg-sky-500 hover:text-black"
                                >
                                  <Phone className="h-3.5 w-3.5" />
                                </a>
                                <a
                                  href={`https://wa.me/91${digits}?text=${whatsappGreeting}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`WhatsApp ${name} ${phone}`}
                                  className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300 transition hover:bg-emerald-500 hover:text-black"
                                >
                                  <WhatsAppIcon className="h-4 w-4" />
                                </a>
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                        <T hi={info.body} gu={info.bodyGu} />
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Live Google Map */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
              <iframe
                src={SHOP_INFO.mapsEmbedUrl}
                title={`${SHOP_INFO.name} on Google Maps`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-72 w-full border-0 sm:h-80"
              />
              <div className="flex flex-col items-start justify-between gap-3 bg-black/30 px-4 py-3 sm:flex-row sm:items-center">
                <p className="text-xs text-zinc-300">
                  <T
                    hi="Near Mahadev Temple, Dindoli Rd — Navagam, Surat"
                    gu="મહાદેવ મંદિર પાસે, ડિંડોલી રોડ — નવાગામ, સુરત"
                  />
                </p>
                <a
                  href={SHOP_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f6e27a] px-4 py-2 text-xs font-bold text-black"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <T hi="Get Directions" gu="રસ્તો જુઓ" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
            <p className="text-center sm:text-left">
              © <CurrentYear />{" "}
              <T hi={SHOP_INFO.name} gu={SHOP_NAME_GU} />
              <span className="mx-2 text-zinc-600">•</span>
              <span className="font-display text-sm text-[#fde68a]/90 italic">
                <T hi={SHOP_INFO.tagline} gu={SHOP_INFO.taglineGu} />
              </span>
            </p>
            <p className="text-zinc-400">
              <T
                hi="Paan • Mava • Sopari • Cold Drinks • Attar, Belts & Store"
                gu="પાન • માવો • સોપારી • કોલ્ડ ડ્રિંક્સ • અત્તર, બેલ્ટ અને સ્ટોર"
              />
            </p>
          </div>

          <p className="mt-5 text-center text-[11px] leading-relaxed text-zinc-500">
            <T
              hi={`Surat mein pan shop — ${SHOP_INFO.areasServed.join(" • ")}`}
              gu={`સુરતમાં પાનની દુકાન — ${SHOP_INFO.areasServed
                .map((area) => AREA_GU[area] ?? area)
                .join(" • ")}`}
            />
          </p>
        </div>
      </footer>
    </>
  );
}
