import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { PaanStudio } from "@/components/PaanStudio";
import { PaanMenuSection } from "@/components/PaanMenuSection";
import { ColdDrinksSection } from "@/components/ColdDrinksSection";
import { EssentialsSection } from "@/components/EssentialsSection";
import { CombosSection } from "@/components/CombosSection";
import { ReviewsAndFooter } from "@/components/ReviewsAndFooter";
import { RealTimeEffects } from "@/components/RealTimeEffects";
import { FAQS, FOUNDED_YEAR, SHOP_INFO } from "@/data/menu";
import { FaqSection } from "@/components/FaqSection";
import { SITE_URL } from "@/lib/site";

// Structured data so Google understands this is a local shop (name, address, hours, phone).
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  "@id": `${SITE_URL}/#store`,
  name: SHOP_INFO.name,
  description:
    "શિવહીરા નગર, નવાગામ (ડિંડોલી), સુરતની 1986થી ચાલતી પાનની દુકાન. Oldest pan shop in Navagam, Dindoli, Surat — since 1986.",
  slogan: [SHOP_INFO.taglineGu, SHOP_INFO.tagline],
  foundingDate: String(FOUNDED_YEAR),
  founder: { "@type": "Person", name: SHOP_INFO.founder },
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.webp`,
  image: [`${SITE_URL}/opengraph-image.jpg`, `${SITE_URL}/images/shop/shop-front-hd.webp`],
  telephone: SHOP_INFO.phones.map((p) => `+91${p.replace(/\D/g, "").replace(/^0/, "")}`),
  priceRange: "₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, UPI",
  address: {
    "@type": "PostalAddress",
    streetAddress: SHOP_INFO.streetAddress,
    addressLocality: SHOP_INFO.locality,
    addressRegion: SHOP_INFO.region,
    postalCode: SHOP_INFO.postalCode,
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", ...SHOP_INFO.geo },
  areaServed: SHOP_INFO.areasServed.map((name) => ({ "@type": "Place", name })),
  alternateName: ["Shivshakti Pan Center", "શિવ શક્તિ પાન સેન્ટર", "શિવશક્તિ પાન સેન્ટર"],
  keywords:
    "pan shop Surat, paan, meetha paan, mava, sopari, cold drinks, Shivhira Nagar, Navagam, Dindoli, પાનની દુકાન સુરત, પાન સેન્ટર નવાગામ, મીઠા પાન, માવો, સોપારી",
  hasMap: SHOP_INFO.googleMapsUrl,
  sameAs: [SHOP_INFO.googleMapsUrl],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "07:00",
      closes: "23:00",
    },
  ],
};

// Gujarati, matching the FAQ text visitors see by default.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "gu",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.qGu ?? f.q,
    acceptedAnswer: { "@type": "Answer", text: f.aGu ?? f.a },
  })),
};

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#050b08] text-[#f4f7f5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <RealTimeEffects />
      <Preloader />
      <Navbar />

      <HeroSection />
      <MarqueeStrip />
      <PaanStudio />
      <PaanMenuSection />
      <ColdDrinksSection />
      <EssentialsSection />
      <CombosSection />
      <FaqSection />
      <ReviewsAndFooter />
    </main>
  );
}
