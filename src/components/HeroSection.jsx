"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, Leaf, Snowflake, Sparkles } from "lucide-react";
import { FizzCanvas } from "./FizzCanvas";
import { ImageSlider } from "./ImageSlider";
import { SHOP_INFO } from "@/data/menu";

const PAAN_SLIDES = [
  { src: "/images/paan/sada-paan.webp", alt: "Calcutta Sada Paan", label: "Sada Paan" },
  { src: "/images/paan/meetha-paan.webp", alt: "Banarasi Meetha Paan", label: "Meetha Paan" },
  { src: "/images/paan/surat-mava.webp", alt: "Vagdiya & 138 Padika Mava", label: "Mava" },
  { src: "/images/paan/sopari.webp", alt: "Sopari ki varieties", label: "Sopari" },
];

const DRINK_SLIDES = [
  { src: "/images/products/thums-up-range.webp", alt: "Thums Up can and bottles", label: "Thums Up" },
  { src: "/images/products/sprite-limca-range.webp", alt: "Sprite and Limca", label: "Sprite & Limca" },
  { src: "/images/products/coca-cola-range.webp", alt: "Coca-Cola bottles", label: "Coca-Cola" },
  { src: "/images/products/maaza-frooti-range.webp", alt: "Maaza and Frooti", label: "Maaza & Frooti" },
  { src: "/images/products/energy-range.webp", alt: "Sting and Red Bull", label: "Sting & Red Bull" },
];

export function HeroSection() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 20 });

  const imageX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const imageY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);
  const floatCardX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const floatCardY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#050b08] pt-28 pb-20"
    >
      {/* Background Hero Visual */}
      <motion.div
        style={{ x: imageX, y: imageY }}
        className="pointer-events-none absolute inset-0 scale-105"
      >
        <Image
          src="/images/paan/meetha-paan.webp"
          alt="Fresh Banarasi Meetha Paan at Shiv Shakti Pan Center"
          fill
          sizes="100vw"
          priority
          className="object-cover object-right opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050b08] via-[#050b08]/88 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050b08] via-transparent to-[#050b08]/60" />
      </motion.div>

      {/* Ambient Glow Orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-emerald-600/20 blur-[130px]" />
      <div className="pointer-events-none absolute right-10 bottom-10 h-80 w-80 rounded-full bg-[#d4af37]/15 blur-[130px]" />

      {/* Lightweight Golden Embers */}
      <FizzCanvas mode="gold-embers" color="#d4af37" density={28} />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-5 lg:grid-cols-12">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 inline-flex max-w-full items-center gap-2 rounded-2xl border border-[#d4af37]/35 bg-[#0a1a13]/80 px-4 py-1.5 text-[10px] leading-snug font-medium tracking-[0.12em] text-[#fde68a] uppercase backdrop-blur-md sm:rounded-full sm:text-xs sm:tracking-[0.2em]"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#d4af37]" />
            <span>Navagam, Dindoli • Surat</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="font-display text-5xl leading-[0.98] font-bold tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span className="block text-white">SHIV SHAKTI</span>
            <span className="text-gold-shimmer mt-1 block">PAN CENTER</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="font-display mt-4 flex items-center gap-3 text-xl text-[#fde68a] italic sm:text-2xl"
          >
            <span className="hidden h-px w-10 shrink-0 bg-gradient-to-r from-transparent to-[#d4af37] sm:block" />
            {SHOP_INFO.tagline}
            <span className="hidden h-px w-10 shrink-0 bg-gradient-to-l from-transparent to-[#d4af37] sm:block" />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg"
          >
            Calcutta &amp; Banarasi{" "}
            <span className="font-semibold text-[#fde68a]">
              Sada &amp; Meetha Paan
            </span>
            ,{" "}
            <span className="font-semibold text-amber-300">
              Vagdiya &amp; 138 Padika Mava
            </span>
            , 4 tarah ki{" "}
            <span className="font-semibold text-emerald-300">Sopari</span>,
            ekdum chilled{" "}
            <span className="font-semibold text-sky-300">
              Thums Up, Sprite, Hell &amp; Red Bull
            </span>{" "}
            aur saath mein{" "}
            <span className="font-semibold text-white">
              Attar, Belts, Cadbury &amp; Balaji
            </span>{" "}
            — sab ek hi dukaan par.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#paan-menu"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f6e27a] to-[#c79522] px-7 py-3.5 text-sm font-bold tracking-wide text-black shadow-[0_0_35px_rgba(212,175,55,0.4)] transition hover:scale-[1.03]"
            >
              <span>Paan, Mava &amp; Sopari</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#cold-bar"
              className="inline-flex items-center gap-2.5 rounded-full border border-sky-400/40 bg-sky-500/10 px-6 py-3.5 text-sm font-semibold text-sky-200 backdrop-blur-md transition hover:border-sky-300 hover:bg-sky-500/20"
            >
              <Snowflake className="h-4 w-4 text-sky-300" />
              <span>Cold &amp; Energy Drinks</span>
            </a>

            <a
              href="#store"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-zinc-200 transition hover:border-[#d4af37]/50 hover:text-[#fde68a]"
            >
              <span>Perfume, Belt &amp; Baaki Saman</span>
            </a>
          </motion.div>

          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6"
          >
            <div>
              <p className="font-display text-2xl font-bold text-[#fde68a]">
                30+ Saal
              </p>
              <p className="text-xs text-zinc-400">Navagam ki sabse purani dukaan</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-emerald-300">
                5.0 ★
              </p>
              <p className="text-xs text-zinc-400">Google rating</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-sky-300">
                7 – 11
              </p>
              <p className="text-xs text-zinc-400">Roz khuli, subah se raat</p>
            </div>
          </motion.div>
        </div>

        {/* Right Floating Cards (clean non-overlapping vertical stack) */}
        <div className="relative grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:gap-6">
          <motion.div
            style={{ x: floatCardX, y: floatCardY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.35 }}
            className="glass-gold w-full overflow-hidden rounded-2xl shadow-2xl lg:w-72"
          >
            <div className="relative h-36 w-full overflow-hidden">
              <ImageSlider slides={PAAN_SLIDES} interval={2800} />
              <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#071912]/80 via-transparent to-black/30" />
              <span className="absolute top-2.5 left-3 z-30 inline-flex items-center gap-1 rounded-full bg-emerald-500/30 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-200 backdrop-blur-md">
                <Leaf className="h-3 w-3 text-emerald-300" /> Roz Taaza
              </span>
            </div>
            <div className="p-4 pt-2">
              <p className="font-display text-xl font-bold text-white">
                Paan, Mava &amp; Sopari
              </p>
              <p className="mt-1 text-xs text-zinc-300">
                Ratna 320, Jagat, Baghban 138/69, Baba 120, Vagdiya aur
                Meetha — sab milega.
              </p>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="font-medium text-[#fde68a]">
                  Sada • Meetha • Mava
                </span>
                <a
                  href="#paan-menu"
                  className="text-emerald-300 underline-offset-4 hover:underline"
                >
                  Explore →
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            style={{ x: imageX, y: floatCardY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.5 }}
            className="glass-card w-full overflow-hidden rounded-2xl border-sky-400/25 shadow-2xl lg:w-72 lg:self-start"
          >
            <div className="relative h-44 w-full overflow-hidden bg-[#f1ede5]">
              <ImageSlider
                slides={DRINK_SLIDES}
                interval={2400}
                fit="contain"
                className="pt-3"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-black/40 to-transparent" />
              <span className="absolute top-2.5 left-3 z-30 inline-flex items-center gap-1 rounded-full bg-sky-600 px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-md">
                <Snowflake className="h-3 w-3 text-white" /> Baraf Jaisa Thanda
              </span>
            </div>
            <div className="p-4 pt-2">
              <p className="font-display text-xl font-bold text-white">
                Cold &amp; Energy Drinks
              </p>
              <p className="mt-1 text-xs text-zinc-300">
                Thums Up, Sprite, Coke, Maaza, Sting, Hell &amp; Red Bull — sab thande.
              </p>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="font-medium text-sky-300">
                  Glass • Bottle • Can
                </span>
                <a
                  href="#cold-bar"
                  className="text-sky-300 underline-offset-4 hover:underline"
                >
                  View Drinks →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Hint */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-[11px] tracking-[0.25em] text-zinc-400 uppercase"
      >
        Neeche Scroll Kariye
      </motion.div>
    </section>
  );
}
