export const SHOP_INFO = {
  name: "Shiv Shakti Pan Center",
  tagline: "Swaad Wahi, Bharosa Wahi — 30 Saal Se",
  whatsappNumber: "919377416596",
  phoneDisplay: "93774 16596",
  phones: ["93774 16596", "98252 38467", "98245 35017"],
  address:
    "Shop No. 4, Shivhira Nagar, Navagam, Dindoli Rd, near Mahadev Temple, Udhana, Surat, Gujarat 394210",
  timings: "7:00 AM – 11:00 PM (Daily)",
  rating: "5.0 ★ on Google",
  googleMapsUrl: "https://share.google/VOvRzUPfyaXOzCqLH",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Shiv+Shakti+Pan+Center,+Shivhira+Nagar,+Navagam,+Dindoli+Rd,+Surat,+Gujarat+394210&output=embed",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Shiv+Shakti+Pan+Center,+Shivhira+Nagar,+Navagam,+Dindoli+Rd,+Surat,+Gujarat+394210",
  streetAddress: "Shop No. 4, Shivhira Nagar, Navagam, Dindoli Rd, near Mahadev Temple",
  locality: "Surat",
  region: "Gujarat",
  postalCode: "394210",
  // Nearby Surat areas — used in SEO tags, structured data and the footer.
  areasServed: [
    "Navagam",
    "Dindoli",
    "Udhana",
    "Godadara",
    "Limbayat",
    "Pandesara",
    "Bhestan",
    "Parvat Patiya",
    "Kharwasa",
    "Surat",
  ],
};

// Real questions customers ask — shown on the page and given to Google as FAQ data.
export const FAQS = [
  {
    q: "Surat mein achhi aur purani paan shop kaunsi hai?",
    a: "Shiv Shakti Pan Center — Navagam, Dindoli mein 30 saal se zyada se chal rahi pan shop. Google par 5.0 rating hai aur Udhana, Godadara, Limbayat se bhi customers aate hain.",
  },
  {
    q: "Shiv Shakti Pan Center kahan hai?",
    a: "Shop No. 4, Shivhira Nagar, Navagam, Dindoli Road, Mahadev Temple ke paas, Surat, Gujarat 394210.",
  },
  {
    q: "Pan shop kitne baje khulti hai?",
    a: "Roz subah 7 baje se raat 11 baje tak — hafte ke saaton din.",
  },
  {
    q: "Kaunse paan milte hain?",
    a: "Calcutta Sada Paan, Banarasi Sada Paan aur Banarasi Meetha Paan — Ratna 320, Jagat, Baghban 138/69, Baba 120 ya Plain, jaisa aap chahein.",
  },
  {
    q: "Kya bina tambakhu wala meetha paan milta hai?",
    a: "Haan. Banarasi Meetha Paan aur Meetha Mava dono bina tambakhu ke milte hain — gulkand, saunf aur chandi vark ke saath.",
  },
  {
    q: "Mava aur sopari kaunsi milti hai?",
    a: "Vagdiya Mava, 138 Padika Mava, Meetha Mava, aur Katri, Sekeli, Kaccha Tukda va Nagpuri — 4 tarah ki sopari.",
  },
  {
    q: "Cold drinks aur energy drinks milte hain?",
    a: "Haan, thande Thums Up, Sprite, Limca, Coca-Cola, Maaza, Frooti, Sting, Hell aur Red Bull — glass bottle, PET bottle aur can mein.",
  },
  {
    q: "Order ya poochne ke liye kaise contact karein?",
    a: "Call ya WhatsApp kariye: 93774 16596, 98252 38467 ya 98245 35017. Payment cash aur UPI dono se.",
  },
];

// "30 Saal Ka Safar" — replace photos with the old family photos when available
// (put them in public/images/journey/ and change `image`). Add a `year` if known.
export const JOURNEY = [
  {
    id: "shuruaat",
    title: "Shuruaat",
    when: "30+ saal pehle",
    text: "Shivhira Nagar, Navagam mein Shiv Shakti Pan Center ki shuruaat hui — Mahadev Mandir ke paas, Dindoli Road par.",
    image: "/images/journey/shuruaat.webp",
  },
  {
    id: "parivaar",
    title: "Parivaar Ki Shop",
    when: "Peedhi dar peedhi",
    text: "Shop aaj bhi wahi parivaar chalata hai. Paan, mava aur sopari ke saath cold drinks, attar, belt aur roz ka saman bhi milta hai.",
    image: "/images/journey/parivaar.webp",
  },
  {
    id: "aaj",
    title: "Aaj",
    when: "Navagam ki sabse purani dukaan",
    text: "Roz subah 7 se raat 11 tak khuli. Google par 5.0 rating — aur aaj bhi hum khud shop par milte hain.",
    image: "/images/journey/aaj.webp",
  },
];

export const PAAN_MENU = [
  {
    id: "calcutta-sada-paan",
    name: "Calcutta Sada Paan",
    hindiTag: "कलकत्ता सादा पान",
    category: "Classic Paan",
    badge: "Sab Blends",
    image: "/images/paan/sada-paan.webp",
    description:
      "Kadak Calcutta patta, shuddh kattha-chuna ke saath — aapki pasand ka Ratna 320, Jagat, Baghban 138, Baghban 69, Baba 120 ya Plain Sada.",
    ingredients: [
      "Calcutta Leaf",
      "Ratna 320",
      "Jagat / Baghban 138 & 69",
      "Baba 120",
    ],
    accent: "#34d399",
    vibeLevel: { sweet: 10, fresh: 92, richness: 88 },
  },
  {
    id: "banarasi-sada-paan",
    name: "Banarasi Sada Paan",
    hindiTag: "बनारसी सादा पान",
    category: "Classic Paan",
    badge: "Dukaan Ka Classic",
    image: "/images/paan/banarasi-leaf.webp",
    description:
      "Naram aur khushbudaar Banarasi patta, saaf-suthra kattha-chuna ke saath — Ratna 320, Jagat, Baghban 138, Baghban 69, Baba 120 ya Plain.",
    ingredients: [
      "Banarasi Leaf",
      "Ratna 320",
      "Baghban 138 / 69",
      "Baba 120",
    ],
    accent: "#22c55e",
    vibeLevel: { sweet: 15, fresh: 90, richness: 88 },
  },
  {
    id: "banarasi-meetha-paan",
    name: "Banarasi & Special Meetha Paan",
    hindiTag: "बनारसी मीठा पान",
    category: "Meetha Specials",
    badge: "Bina Tambakhu",
    image: "/images/paan/meetha-paan.webp",
    description:
      "Meetha khushbudaar Banarasi patta — shuddh gulab gulkand, meethi saunf, nariyal, cherry, khajur, tutti-frutti aur chandi ka vark.",
    ingredients: ["Rose Gulkand", "Sweet Saunf", "Coconut", "Silver Vark"],
    accent: "#d4af37",
    vibeLevel: { sweet: 95, fresh: 86, richness: 88 },
  },
  {
    id: "vagdiya-padika-mava",
    name: "Vagdiya & 138 Padika Mava",
    hindiTag: "वागड़िया व 138 पड़ीका मावा",
    category: "Mava & Sopari",
    badge: "Surat Special",
    image: "/images/paan/surat-mava.webp",
    description:
      "Asli taaza ghisa hua Vagdiya Mava aur 138 Padika Mava — Jagat, Baghban 69 aur Ratna 320 blend ke saath bhi milta hai.",
    ingredients: ["Vagdiya Mava", "138 Padika", "Jagat / Baghban 69", "Ratna 320"],
    accent: "#f59e0b",
    vibeLevel: { sweet: 18, fresh: 78, richness: 96 },
  },
  {
    id: "meetha-mava",
    name: "Meetha Mava",
    hindiTag: "मीठा मावा",
    category: "Mava & Sopari",
    badge: "Bina Tambakhu",
    image: "/images/paan/meetha-mava.webp",
    description:
      "Surat style Meetha Mava — meethi saunf, gulkand, elaichi aur barik supari se bana hua.",
    ingredients: ["Meetha Mava", "Sweet Saunf", "Elaichi", "Gulkand"],
    accent: "#fb7185",
    vibeLevel: { sweet: 82, fresh: 84, richness: 85 },
  },
  {
    id: "sopari-varieties",
    name: "Sopari Collection (4 Tarah Ki)",
    hindiTag: "सुपारी स्पेशल वैरायटी",
    category: "Mava & Sopari",
    badge: "Taaza Cutting",
    image: "/images/paan/sopari.webp",
    description:
      "Har tarah ki asli sopari, roz taaza: Katri Sopari, Sekeli Sopari (seki hui), Kaccha Tukda aur Nagpuri Sopari.",
    ingredients: [
      "Katri Sopari",
      "Sekeli Sopari",
      "Kaccha Tukda",
      "Nagpuri Sopari",
    ],
    accent: "#eab308",
    vibeLevel: { sweet: 15, fresh: 88, richness: 94 },
  },
];

export const CUSTOM_PAAN_OPTIONS = {
  leaves: [
    {
      id: "calcutta",
      name: "Calcutta Leaf",
      note: "Kadak aur classic",
      color: "#10b981",
      image: "/images/paan/calcutta-leaf.webp",
    },
    {
      id: "banarasi",
      name: "Banarasi Leaf",
      note: "Naram aur khushbudaar",
      color: "#22c55e",
      image: "/images/paan/banarasi-leaf.webp",
    },
    {
      id: "maghai",
      name: "Mava / Sopari Bowl",
      note: "Vagdiya, Padika & Cutting",
      color: "#d4af37",
      image: "/images/paan/surat-mava.webp",
    },
  ],
  styles: [
    {
      id: "calcutta-sada",
      name: "Calcutta Sada",
      effect: "emerald",
      sweet: 10,
      fresh: 70,
      richness: 60,
      image: "/images/paan/sada-paan.webp",
    },
    {
      id: "banarasi-sada",
      name: "Banarasi Sada",
      effect: "spices",
      sweet: 15,
      fresh: 68,
      richness: 62,
      image: "/images/paan/banarasi-leaf.webp",
    },
    {
      id: "meetha",
      name: "Meetha Paan / Mava",
      effect: "gold",
      sweet: 72,
      fresh: 55,
      richness: 58,
      image: "/images/paan/meetha-paan.webp",
    },
    {
      id: "mava",
      name: "Vagdiya / 138 Padika Mava",
      effect: "mava",
      sweet: 15,
      fresh: 50,
      richness: 90,
      image: "/images/paan/surat-mava.webp",
    },
  ],
  toppings: [
    { id: "ratna-320", name: "Ratna 320", sweet: 0, fresh: 8, richness: 32 },
    { id: "jagat", name: "Jagat", sweet: 0, fresh: 10, richness: 25 },
    { id: "baghban-138", name: "Baghban 138", sweet: 5, fresh: 10, richness: 28 },
    { id: "baghban-69", name: "Baghban 69", sweet: 5, fresh: 10, richness: 25 },
    { id: "baba-120", name: "Baba 120", sweet: 0, fresh: 8, richness: 30 },
    { id: "katri-sekeli", name: "Katri / Sekeli Sopari", sweet: 5, fresh: 15, richness: 22 },
    { id: "kaccha-nagpuri", name: "Kaccha Tukda / Nagpuri", sweet: 0, fresh: 15, richness: 24 },
    { id: "gulkand", name: "Rose Gulkand & Saunf", sweet: 25, fresh: 20, richness: 15 },
    { id: "vark", name: "Kesar & Silver Vark", sweet: 10, fresh: 12, richness: 18 },
  ],
};

export const COLD_DRINKS = [
  {
    id: "thums-up",
    name: "Thums Up (Glass, Bottle & Sachet)",
    subtitle: "Toofani Cola • Har Size Thanda",
    sizesAvailable: "Thandi Glass Bottle • 250ml / 750ml / 2.25L Bottle • Can",
    badge: "Sabse Zyada Bikne Wala",
    image: "/images/products/thums-up-range.webp",
    description:
      "Baraf jaisi thandi Thums Up — glass bottle, har size ki PET bottle aur can, seedha deep-chiller se.",
    notes: ["Thandi Glass Bottle", "PET Bottle", "Can & Party Pack"],
    themeColor: "#ef4444",
    glowRgba: "rgba(239, 68, 68, 0.32)",
    gradientClass: "from-red-600/30 via-rose-950/40 to-transparent",
  },
  {
    id: "sprite",
    name: "Sprite & Limca",
    subtitle: "Nimbu Wala Taste • Glass & PET Bottle",
    sizesAvailable: "Thandi Glass Bottle • 250ml / 750ml / 2.25L Bottle • Can",
    badge: "Hamesha Thanda",
    image: "/images/products/sprite-limca-range.webp",
    description:
      "Ekdum thandi Sprite aur khatti-meethi Limca — glass bottle, can, chhoti bottle aur family size PET bottle.",
    notes: ["Thandi Glass & Can", "PET Bottle", "Taazgi Bhara Nimbu"],
    themeColor: "#22c55e",
    glowRgba: "rgba(34, 197, 94, 0.32)",
    gradientClass: "from-emerald-500/30 via-green-950/40 to-transparent",
  },
  {
    id: "coca-cola-pepsi",
    name: "Coca-Cola, Pepsi & Jeera Soda",
    subtitle: "Classic Cola & Hajme Wala Masala Jeera",
    sizesAvailable: "Glass Bottle • 250ml / 750ml Bottle • Sachet Drink Mix",
    image: "/images/products/coca-cola-range.webp",
    description:
      "Thandi Coca-Cola, Pepsi, RimZim / Lahori Jeera bottle, aur instant sachet (Jaljeera, Rasna, Tang) — hamesha ready.",
    notes: ["Glass & PET Bottle", "Jeera Soda", "Cold Drink Sachet"],
    themeColor: "#38bdf8",
    glowRgba: "rgba(56, 189, 248, 0.32)",
    gradientClass: "from-sky-500/30 via-cyan-950/40 to-transparent",
  },
  {
    id: "maaza-frooti-sachet",
    name: "Maaza, Frooti & Sachet Packs",
    subtitle: "Aam Wale Drinks • Bottle, Tetra & Sachet",
    sizesAvailable: "Sachet / Tetra Pack • Glass Bottle • 600ml / 1.2L Bottle",
    badge: "Sabki Pasand",
    image: "/images/products/maaza-frooti-range.webp",
    description:
      "Thandi Maaza, Frooti, Appy Fizz, Amul Kool, aur sachet & glass/PET bottle — jaldi lo aur chalo.",
    notes: ["Glass & PET Bottle", "Tetra & Sachet", "Thanda Bisleri Paani"],
    themeColor: "#f59e0b",
    glowRgba: "rgba(245, 158, 11, 0.32)",
    gradientClass: "from-amber-500/30 via-orange-950/40 to-transparent",
  },
  {
    id: "energy-drinks-range",
    name: "Energy Drinks (Sasta Se Premium Tak)",
    subtitle: "Sting • Hell Energy • Red Bull • Monster",
    sizesAvailable: "₹20 wale Sting & Hell se lekar Premium Red Bull & Monster tak",
    badge: "Poori Range",
    image: "/images/products/energy-range.webp",
    description:
      "Har budget ki energy drink — sasti Sting & Hell Energy se lekar premium Red Bull aur Monster tak, sab baraf jaisi thandi.",
    notes: ["Sting (Sasta)", "Hell Energy", "Red Bull & Monster (Premium)"],
    themeColor: "#eab308",
    glowRgba: "rgba(234, 179, 8, 0.3)",
    gradientClass: "from-yellow-500/25 via-zinc-950/50 to-transparent",
  },
];

export const ESSENTIALS_MENU = [
  {
    id: "attar-perfumes",
    name: "Attar, Denver & Metron London Perfumes",
    category: "Attar & Perfumes",
    badge: "Asli Khushbu",
    image: "/images/products/perfumes-set.webp",
    description:
      "Der tak tikne wale Attar roll-on, Metron London White, Denver deo & Hamilton pocket perfume, Fogg aur Wild Stone — sab dukaan par ready.",
    tags: ["Attar Roll-Ons", "Metron London", "Denver", "Pocket Perfumes"],
    accent: "#d4af37",
  },
  {
    id: "leather-belts",
    name: "Gents Belt — Formal, Casual & Reversible",
    category: "Belts & Purses",
    badge: "Badhiya Quality",
    image: "/images/products/belts-set.webp",
    description:
      "Asli leather ke belt, kaale aur brown mein — formal buckle, casual style aur do-taraf wale reversible belt.",
    tags: ["Formal Kaala", "Casual Brown", "Reversible"],
    accent: "#f59e0b",
  },
  {
    id: "mens-purses-wallets",
    name: "Gents Wallet & Purse",
    category: "Belts & Purses",
    badge: "Roz Ke Liye",
    image: "/images/products/wallets-set.webp",
    description:
      "Leather ke bi-fold wallet — kaala, brown aur do-rang wala, card slot aur note pocket ke saath.",
    tags: ["Bi-Fold", "Card Slot", "Kaala / Brown / Do-Rang"],
    accent: "#38bdf8",
  },
  {
    id: "cadbury-chocolates",
    name: "Dairy Milk, KitKat & 5 Star",
    category: "Chocolates & Balaji",
    badge: "Thanda Stock",
    image: "/images/products/chocolates-set.webp",
    description:
      "Cadbury Dairy Milk, Nestlé KitKat aur Cadbury 5 Star — saath mein Silk aur Perk — chocolate cooler mein taaza rakhe hue.",
    tags: ["Dairy Milk", "KitKat", "5 Star", "Silk & Perk"],
    accent: "#a855f7",
  },
  {
    id: "pulse-kaju-chocolates",
    name: "Pulse, Mango Bite & Kaccha Mango Bite",
    category: "Chocolates & Balaji",
    badge: "Sabki Favourite",
    image: "/images/products/candies-set.webp",
    description:
      "Pass Pass Pulse Kachcha Aam, Parle Mango Bite aur Kaccha Mango Bite — saath mein Eclairs, Center Fresh aur Happydent bhi.",
    tags: ["Pulse", "Mango Bite", "Kaccha Mango Bite", "Center Fresh"],
    accent: "#fb7185",
  },
  {
    id: "balaji-wafers",
    name: "Balaji Wafers (Sab Flavour)",
    category: "Chocolates & Balaji",
    badge: "Sirf Balaji",
    image: "/images/products/balaji-set.webp",
    description:
      "Poori Balaji range — Crunchex Chilli Tadka, Crunchem Simply Salted, Peri Peri & Cream & Onion, Chataka Pataka Masala Masti aur Wheelos.",
    tags: ["Crunchex", "Crunchem", "Chataka Pataka", "Wheelos"],
    accent: "#34d399",
  },
  {
    id: "pan-masala-tambakhu",
    name: "Pan Masala & Tambakhu",
    category: "Bidi & Cigarette",
    badge: "Dukaan Par Milta Hai",
    image: "/images/products/pan-masala-hd.webp",
    description:
      "Vimal, Karamchand, Tansen, Rajnigandha, Baba Nauratan, Ratna 320, Jagat, Baghban 138 & 69 — sab variety dukaan par milti hai.",
    tags: ["Vimal & Karamchand", "Tansen & Rajnigandha", "Baba Nauratan"],
    accent: "#f97316",
  },
  {
    id: "bidis-collection",
    name: "Mashhoor Bidi",
    category: "Bidi & Cigarette",
    badge: "Dukaan Par Milta Hai",
    image: "/images/products/bidis-hd.webp",
    description:
      "30 Number, Jaswant Chhap Telephone, Bhai Bhai Special, Shivaji aur Mukta bidi — roz taaza bundle.",
    tags: ["30 Number", "Telephone", "Bhai Bhai Special", "Shivaji", "Mukta"],
    accent: "#eab308",
  },
  {
    id: "all-cigarettes",
    name: "Cigarette",
    category: "Bidi & Cigarette",
    badge: "Dukaan Par Milta Hai",
    image: "/images/products/cigarettes-hd.webp",
    description:
      "Gold Flake Premium, Four Square Special, Classic aur Marlboro (Gold, Gold Advance, Fuse Beyond & Clove Mix) — packet aur khuli dono milti hai.",
    tags: ["Gold Flake", "Classic", "Four Square", "Marlboro"],
    accent: "#94a3b8",
  },
];

export const PAIRINGS = [
  {
    id: "sada-mava-thumsup",
    name: "Sada Paan, Mava & Thums Up",
    tagline: "Navagam, Dindoli ki roz ki pasand",
    items: [
      "Calcutta & Banarasi Sada (Ratna 320, Jagat, Baghban 138/69, Baba 120)",
      "Vagdiya & 138 Padika Mava, saath mein Katri / Sekeli / Nagpuri Sopari",
      "Saath mein thandi glass ya bottle wali Thums Up & Sprite",
    ],
    badge: "Roz Ka Classic",
    accent: "gold",
  },
  {
    id: "meetha-energy-chill",
    name: "Meetha Paan, Cadbury & Energy",
    tagline: "Meetha bhi, thanda bhi",
    items: [
      "Bina tambakhu ka Banarasi Meetha & Meetha Mava",
      "Cadbury Dairy Milk, KitKat, 5 Star, Pulse, Kaju Flavour & Balaji Wafers",
      "Sting & Hell se lekar Red Bull tak energy drinks",
    ],
    badge: "Din Bhar Taazgi",
    accent: "emerald",
  },
  {
    id: "all-in-one-stop",
    name: "Perfume, Belt, Purse & Bidi-Cigarette",
    tagline: "Sirf pan center nahi, usse bhi zyada",
    items: [
      "Attar, Denver, Metron London perfume, leather belt & purse",
      "Vimal, Karamchand, Tansen, Rajnigandha, Baba Nauratan",
      "Har tarah ki Bidi & Cigarette",
    ],
    badge: "Sab Ek Hi Chhat Ke Neeche",
    accent: "cyan",
  },
];

// Paste real Google reviews here (copy from the shop's Google profile).
// The reviews strip only shows when this list has entries.
// Format: { name: "Customer name", rating: 5, quote: "Review text", when: "2 months ago" }
export const REVIEWS = [];
