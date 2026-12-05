export const site = {
  name: "PixelSqueeze",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  tagline: "Free Online Image Compressor",
  // Edit these before launch. Do not publish placeholder legal details.
  author: "The PixelSqueeze team",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@example.com",
 legalName: "Fahad",
  limits: { maxFileMB: 25, maxFiles: 30 },
  gaId: process.env.NEXT_PUBLIC_GA_ID,
  adsEnabled: process.env.NEXT_PUBLIC_ADS_ENABLED === "true",
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT,
};
