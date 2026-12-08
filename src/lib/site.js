// Public URL of the website. Set NEXT_PUBLIC_SITE_URL once a domain is bought
// (e.g. https://shivshaktipancenter.in). On Vercel the production URL is used automatically.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");
