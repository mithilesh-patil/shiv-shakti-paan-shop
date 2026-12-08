export default function manifest() {
  return {
    name: "Shiv Shakti Pan Center",
    short_name: "Shiv Shakti",
    description: "Navagam, Dindoli ki sabse purani pan ki dukaan — 30+ saal se.",
    start_url: "/",
    display: "standalone",
    background_color: "#050b08",
    theme_color: "#050b08",
    icons: [
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      { src: "/logo.webp", sizes: "1024x1024", type: "image/webp" },
    ],
  };
}
