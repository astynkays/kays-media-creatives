export const siteConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://kaysmedia.vercel.app",
  siteName: "Kays Media Creatives",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+27813363714",
  businessEmail: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "hello@kaysmediacreatives.com",
  social: {
    instagram: "https://www.instagram.com/astyn_kays/",
    facebook: "https://www.facebook.com/profile.php?id=61591484774624&mibextid=ZbWKwl",
    tiktok: "https://www.tiktok.com/@astyn_kays",
    linkedin: "",
  },
  seo: {
    title: "Kays Media Creatives | Design. Identity. Digital Presence.",
    description:
      "We help brands in Zambia, South Africa & Zimbabwe build strong identities, websites & digital presence that actually converts.",
    ogImage: "/brand/og-image.jpg",
  },
} as const;
