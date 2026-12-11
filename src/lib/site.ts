const env = (key: string) => process.env[key]?.trim() || undefined;

export const site = {
  name: "Akithya Technologies",
  brandLine: "Where Ideas Become Digital Reality.",
  description:
    "Structured technical training from Akithya Technologies: 365-day flagship programs and 30 and 45-day short courses in Full Stack, AI & ML, DevOps, Data Analytics and digital skills.",
  url: (env("SITE_URL") ?? env("RENDER_EXTERNAL_URL") ?? "http://localhost:3000").replace(/\/$/, ""),
  email: env("CONTACT_EMAIL"),
  phone: env("CONTACT_PHONE"),
  whatsapp: env("CONTACT_WHATSAPP")?.replace(/\D/g, ""),
  address: env("CONTACT_ADDRESS"),
  gaId: env("GA_MEASUREMENT_ID"),
  legalApproved: env("LEGAL_APPROVED") === "true",
};
