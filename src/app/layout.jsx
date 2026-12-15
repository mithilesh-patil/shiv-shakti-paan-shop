import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Noto_Sans_Gujarati,
  Noto_Serif_Gujarati,
} from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import { LANG_INIT_SCRIPT } from "@/components/LangToggle";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

// All four are variable fonts: one file per family covers every weight we use.
const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

// Gujarati is the default language, so these are preloaded. "optional" means a
// late font is skipped for that visit instead of swapping in and shifting the layout.
const gujaratiSans = Noto_Sans_Gujarati({
  variable: "--font-gu-sans",
  subsets: ["gujarati"],
  display: "optional",
});

const gujaratiSerif = Noto_Serif_Gujarati({
  variable: "--font-gu-serif",
  subsets: ["gujarati"],
  display: "optional",
});

// Google: English + Gujarati so both "Shiv Shakti Pan Center" and "શિવ શક્તિ પાન સેન્ટર" searches match.
const title = "Shiv Shakti Pan Center | શિવ શક્તિ પાન સેન્ટર — Navagam, Surat";
const description =
  "શિવહીરા નગર, નવાગામ (ડિંડોલી), સુરતની 1986થી ચાલતી પાનની દુકાન. Pan shop in Navagam, Dindoli, Surat — Calcutta & Banarasi meetha paan, Vagdiya mava, sopari, cold drinks. Roz 7 AM – 11 PM.";

// WhatsApp / Facebook / Twitter link preview: Gujarati, like the site's default language.
const shareTitle = "શિવ શક્તિ પાન સેન્ટર — શિવહીરા નગર, નવાગામ, સુરત";
const shareDescription =
  "સ્વાદ એ જ, ભરોસો એ જ — 1986 થી. કલકત્તા અને બનારસી પાન, વગડિયા માવો, સોપારી અને ઠંડા કોલ્ડ ડ્રિંક્સ • રોજ સવારે 7 થી રાત્રે 11.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | Shiv Shakti Pan Center",
  },
  description,
  applicationName: "Shiv Shakti Pan Center",
  keywords: [
    "Shiv Shakti Pan Center",
    "Shivshakti Pan Center Surat",
    "pan shop in Surat",
    "paan shop Surat",
    "best paan in Surat",
    "pan shop near me",
    "paan shop near me",
    "best paan shop in Surat",
    "best pan shop Surat",
    "famous paan shop Surat",
    "oldest pan shop Surat",
    "best meetha paan Surat",
    "tobacco free meetha paan Surat",
    "pan shop open till 11 pm Surat",
    "pan shop Navagam",
    "pan shop Shivhira Nagar",
    "pan shop Dindoli",
    "pan shop Udhana",
    "pan shop Godadara",
    "pan shop Limbayat",
    "pan shop Pandesara",
    "pan shop Bhestan",
    "pan center Dindoli Road",
    "pan center near Mahadev Temple Dindoli",
    "meetha paan Surat",
    "Calcutta paan Surat",
    "Banarasi paan Surat",
    "Vagdiya mava Surat",
    "138 padika mava",
    "mava Surat",
    "sopari Surat",
    "cold drinks Dindoli",
    "Thums Up Dindoli",
    "attar perfume Dindoli",
    "શિવ શક્તિ પાન સેન્ટર",
    "શિવશક્તિ પાન સેન્ટર",
    "પાન સેન્ટર સુરત",
    "પાનની દુકાન સુરત",
    "પાન સેન્ટર નવાગામ",
    "પાન સેન્ટર ડિંડોલી",
    "પાન સેન્ટર શિવહીરા નગર",
    "મીઠા પાન સુરત",
    "વગડિયા માવો",
    "સોપારી સુરત",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "gu_IN",
    alternateLocale: ["en_IN"],
    url: "/",
    siteName: "શિવ શક્તિ પાન સેન્ટર | Shiv Shakti Pan Center",
    title: shareTitle,
    description: shareDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: shareDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  // After verifying in Google Search Console, paste the code here:
  // verification: { google: "XXXXXXXX" },
  other: {
    "geo.region": "IN-GJ",
    "geo.placename": "Shivhira Nagar, Navagam, Dindoli, Surat",
  },
};

export const viewport = {
  themeColor: "#050b08",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="gu-IN"
      suppressHydrationWarning
      className={`${cormorant.variable} ${jakarta.variable} ${gujaratiSans.variable} ${gujaratiSerif.variable} dark scroll-smooth`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_INIT_SCRIPT }} />
      </head>
      <body className="bg-[#050b08] text-[#f4f7f5] antialiased selection:bg-[#d4af37]/30 selection:text-[#fde68a] overflow-x-clip">
        {children}
        {/* Vercel visitor analytics + real-user speed metrics (enable both in the Vercel dashboard) */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
