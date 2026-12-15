"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Menu, Phone, X } from "lucide-react";
import { SHOP_INFO } from "@/data/menu";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { LangToggle } from "./LangToggle";
import { T } from "./T";

const mainNumber = SHOP_INFO.whatsappNumber.replace(/^91/, "");
const QUICK_ACTIONS = [
  {
    label: "Call",
    labelGu: "કૉલ",
    href: `tel:+91${mainNumber}`,
    icon: Phone,
    className: "bg-sky-500/15 text-sky-300",
  },
  {
    label: "WhatsApp",
    href: `https://wa.me/91${mainNumber}?text=${encodeURIComponent(
      `Namaste ${SHOP_INFO.name}! Mujhe aapki shop ke baare mein poochna tha.`
    )}`,
    external: true,
    icon: WhatsAppIcon,
    className: "bg-emerald-500 text-black",
  },
  {
    label: "Directions",
    labelGu: "રસ્તો",
    href: SHOP_INFO.directionsUrl,
    external: true,
    icon: MapPin,
    className: "bg-[#d4af37]/15 text-[#fde68a]",
  },
];

// Keep in page order — the scroll-spy picks the last section scrolled past.
const NAV_LINKS = [
  { id: "studio", label: "Make Your Paan", labelGu: "તમારું પાન", href: "#studio" },
  { id: "paan-menu", label: "Paan Menu", labelGu: "પાન મેનુ", href: "#paan-menu" },
  { id: "cold-bar", label: "Cold Drinks", labelGu: "કોલ્ડ ડ્રિંક્સ", href: "#cold-bar" },
  { id: "store", label: "Shop Items", labelGu: "દુકાનનો સામાન", href: "#store" },
  { id: "faq", label: "FAQ", labelGu: "સવાલ-જવાબ", href: "#faq" },
  { id: "our-shop", label: "About Us", labelGu: "અમારા વિશે", href: "#our-shop" },
  { id: "contact", label: "Contact", labelGu: "સંપર્ક", href: "#contact" },
];

function LiveStatus({ status }) {
  if (!status) return <T hi="Open • 7 AM – 11 PM" gu="ખુલ્લું • સવારે 7 – રાત્રે 11" />;
  return status.isOpen ? (
    <T hi={`OPEN NOW • ${status.time}`} gu={`અત્યારે ખુલ્લું • ${status.time}`} />
  ) : (
    <T hi={`Opens 7 AM • ${status.time}`} gu={`સવારે 7 વાગ્યે ખુલશે • ${status.time}`} />
  );
}

export function Navbar() {
  const [liveStatus, setLiveStatus] = useState(null);
  const [activeId, setActiveId] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  // How much the desktop bar has to shrink to fit the current screen:
  // 0 = everything, 1 = hide live status, 2 = icon-only "Visit Shop", 3 = hamburger menu.
  const barRef = useRef(null);
  const [fitLevel, setFitLevel] = useState(0);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    let lastWidth = bar.clientWidth;
    const observer = new ResizeObserver(() => {
      if (bar.clientWidth !== lastWidth) {
        lastWidth = bar.clientWidth;
        setFitLevel(0); // re-measure from the fullest layout
      }
    });
    observer.observe(bar);
    // Gujarati labels have different widths — re-measure after switching language.
    const onLangChange = () => setFitLevel(0);
    window.addEventListener("langchange", onLangChange);
    return () => {
      observer.disconnect();
      window.removeEventListener("langchange", onLangChange);
    };
  }, []);

  useLayoutEffect(() => {
    const bar = barRef.current;
    if (bar && fitLevel < 3 && bar.scrollWidth > bar.clientWidth + 1) {
      setFitLevel((level) => level + 1);
    }
  }, [fitLevel, liveStatus]);

  const desktopNav = fitLevel < 3;
  const hamburgerVisibility = desktopNav ? "lg:hidden" : "";

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const ist = new Date(utc + 5.5 * 3600000);
      const hour = ist.getHours();
      const isOpen = hour >= 7 && hour < 23;
      const timeStr = ist.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      setLiveStatus({ isOpen, time: timeStr });
    };

    checkStatus();
    const interval = window.setInterval(checkStatus, 30000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);

    const handleScroll = () => {
      // At the very bottom the last section can't scroll up to the line, so pick it directly.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;
      if (atBottom) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      // A section is active once its top passes 40% of the viewport.
      const line = window.innerHeight * 0.4;
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) {
          current = id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <>
      {/* Dim + blur the page behind the open mobile menu; tap to close */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={`fixed inset-0 z-30 bg-black/75 backdrop-blur-md ${hamburgerVisibility}`}
          />
        )}
      </AnimatePresence>

    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="fixed inset-x-0 top-4 z-40 mx-auto flex max-w-7xl items-center justify-between px-4 2xl:max-w-[1440px]"
    >
      <div ref={barRef} className="glass-card flex w-full items-center justify-between gap-4 overflow-hidden rounded-full px-4 py-2.5 shadow-[0_14px_45px_rgba(0,0,0,0.6)] sm:px-6">
        {/* Brand */}
        <a href="#top" className="group flex shrink-0 items-center gap-2.5">
          <Image
            src="/logo-mark-v2.webp"
            alt="Shiv Shakti Pan Center logo"
            width={80}
            height={80}
            loading="eager"
            className="h-10 w-10 shrink-0 drop-shadow-[0_0_10px_rgba(212,175,55,0.35)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
          />
          <div className="leading-tight whitespace-nowrap">
            <span className="font-display block text-base font-bold tracking-wider text-gold-shimmer sm:text-lg">
              <T hi="SHIV SHAKTI" gu="શિવ શક્તિ" />
            </span>
            <span className="block text-[10px] tracking-[0.2em] text-emerald-300/75 uppercase">
              <T hi="Pan Center • Surat" gu="પાન સેન્ટર • સુરત" />
            </span>
          </div>
        </a>

        {/* Single-line Desktop Links with Active Pill */}
        <nav className={`hidden shrink-0 items-center gap-1 rounded-full border border-white/10 bg-black/30 p-1 ${desktopNav ? "lg:flex" : ""}`}>
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className={`relative whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-semibold tracking-wide uppercase transition-colors xl:px-3 xl:text-xs ${
                  isActive
                    ? "text-black"
                    : "text-zinc-300 hover:text-[#fde68a]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f6e27a] shadow-[0_0_18px_rgba(212,175,55,0.45)]"
                  />
                )}
                <span className="relative z-10">
                  <T hi={link.label} gu={link.labelGu} />
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right Actions — Single-line Pills */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <div className={`hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-medium text-emerald-300 ${fitLevel === 0 ? "lg:flex" : ""}`}>
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>
              <LiveStatus status={liveStatus} />
            </span>
          </div>

          <a
            href={SHOP_INFO.googleMapsUrl}
            aria-label="Visit Shop on Google Maps"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#d4af37]/45 sm:flex bg-gradient-to-r from-[#d4af37]/20 to-emerald-900/40 px-3 py-2 text-xs xl:px-4 font-semibold tracking-wide text-[#fde68a] transition hover:border-[#fde68a] hover:bg-[#d4af37]/25"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className={fitLevel >= 2 ? "lg:hidden" : ""}>
              <T hi="Visit Shop" gu="દુકાને આવો" />
            </span>
          </a>

          <LangToggle />

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#d4af37]/45 bg-black/30 text-[#fde68a] transition hover:bg-[#d4af37]/20 ${hamburgerVisibility}`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className={`absolute inset-x-4 top-full mt-2 rounded-3xl border border-[#d4af37]/25 bg-[#08130d] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.8)] ${hamburgerVisibility}`}
          >
            <ul className="grid gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => {
                        setActiveId(link.id);
                        setMenuOpen(false);
                      }}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold tracking-wide uppercase ${
                        isActive
                          ? "bg-gradient-to-r from-[#d4af37] to-[#f6e27a] text-black"
                          : "text-zinc-200 hover:bg-white/[0.06]"
                      }`}
                    >
                      <T hi={link.label} gu={link.labelGu} />
                      <span aria-hidden="true">→</span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
              {QUICK_ACTIONS.map((action) => {
                const Icon = action.icon;
                return (
                  <a
                    key={action.label}
                    href={action.href}
                    target={action.external ? "_blank" : undefined}
                    rel={action.external ? "noopener noreferrer" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex flex-col items-center justify-center gap-1 rounded-2xl py-3 text-xs font-bold ${action.className}`}
                  >
                    <Icon className="h-5 w-5" />
                    <T hi={action.label} gu={action.labelGu} />
                  </a>
                );
              })}
            </div>
            <div className="mt-3 flex items-center justify-center gap-2 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-3 py-2.5 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <LiveStatus status={liveStatus} />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
    </>
  );
}
