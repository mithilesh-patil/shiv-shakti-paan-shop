import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Noto_Sans_Gujarati,
  Noto_Serif_Gujarati,
} from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import { LANG_INIT_SCRIPT } from "@/components/LangToggle";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

// Gujarati fonts only download once Gujarati text is actually shown.
const gujaratiSans = Noto_Sans_Gujarati({
  variable: "--font-gu-sans",
  subsets: ["gujarati"],
  weight: ["400", "500", "600", "700"],
  preload: false,
});

const gujaratiSerif = Noto_Serif_Gujarati({
  variable: "--font-gu-serif",
  subsets: ["gujarati"],
  weight: ["500", "600", "700"],
  preload: false,
});

const title = "Shiv Shakti Pan Center — Pan Shop in Navagam, Dindoli, Surat";
const description =
  "Surat ki purani pan shop — Shivhira Nagar, Navagam, Dindoli mein 1986 se. Calcutta & Banarasi meetha paan, Vagdiya mava, sopari, cold drinks. Udhana, Godadara, Limbayat ke paas. Roz 7 AM – 11 PM.";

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
    "પાન સેન્ટર સુરત",
    "શિવશક્તિ પાન સેન્ટર",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Shiv Shakti Pan Center",
    title,
    description: "Swaad Wahi, Bharosa Wahi — 1986 Se. Navagam, Dindoli, Surat.",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "Swaad Wahi, Bharosa Wahi — 1986 Se. Navagam, Dindoli, Surat.",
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
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable} ${gujaratiSans.variable} ${gujaratiSerif.variable} dark scroll-smooth`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_INIT_SCRIPT }} />
      </head>
      <body className="bg-[#050b08] text-[#f4f7f5] antialiased selection:bg-[#d4af37]/30 selection:text-[#fde68a] overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
