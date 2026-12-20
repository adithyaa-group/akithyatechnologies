const env = (key: string) => process.env[key]?.trim() || undefined;

export const site = {
  name: "Akithya Technologies",
  brandLine: "Where Ideas Become Digital Reality.",
  description:
    "Akithya Technologies builds websites, web applications and custom software, and trains learners through 365-day flagship programs, short courses, placement preparation and project mentorship.",
  url: (env("SITE_URL") ?? env("RENDER_EXTERNAL_URL") ?? "http://localhost:3000").replace(/\/$/, ""),
  email: env("CONTACT_EMAIL"),
  phone: env("CONTACT_PHONE"),
  whatsapp: env("CONTACT_WHATSAPP")?.replace(/\D/g, ""),
  address: env("CONTACT_ADDRESS"),
  announcement: env("ANNOUNCEMENT"),
  gaId: env("GA_MEASUREMENT_ID"),
  legalApproved: env("LEGAL_APPROVED") === "true",
  social: Object.entries({
    LinkedIn: env("SOCIAL_LINKEDIN"),
    Instagram: env("SOCIAL_INSTAGRAM"),
    YouTube: env("SOCIAL_YOUTUBE"),
    Facebook: env("SOCIAL_FACEBOOK"),
    X: env("SOCIAL_X"),
    GitHub: env("SOCIAL_GITHUB"),
  }).filter((entry): entry is [string, string] => /^https?:\/\//.test(entry[1] ?? "")),
};
