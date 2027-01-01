const env = (key: string) => process.env[key]?.trim() || undefined;

// Optional facts. They are shown on the About page only when set (as environment variables),
// so nothing unverified is published. Example: COMPANY_FOUNDED=2026, COMPANY_LOCATION=Hyderabad, India
export const company = {
  founded: env("COMPANY_FOUNDED"),
  location: env("COMPANY_LOCATION"),
  legalName: env("COMPANY_LEGAL_NAME"),
  ceoName: env("CEO_NAME") ?? "Adithya Krishna",
  ceoTitle: env("CEO_TITLE") ?? "Founder & CEO",
};

export const EPIGRAPH = [
  "Every stage is a battle, the victory is your destination",
  "The courage within you is the army that'll lead you forward",
  "The determination within you is your weapon as a friend",
  "You shouldn't let any of the danger stop you.",
  "when there is nothing to lose in a battle. It is never a mistake to use all of your strength",
  "Nothing is difficult or impossible for you to do.",
  "When you think you are the Champion of the game.",
];

export const MISSION = {
  lead: "To turn ideas into dependable digital products, and to turn learners into capable, job-ready engineers.",
  points: [
    "Build websites, web applications and custom software that solve the client's real problem.",
    "Teach through structured, practical courses, mentored projects and career preparation.",
    "Agree scope clearly, say what is and is not included, and reply to every enquiry.",
  ],
};

export const VISION = {
  lead: "To be a trusted name where technology services and technical education grow together, so that good ideas find the skills to build them.",
  points: [
    "A single platform where people can commission software or learn to build it.",
    "A growing catalogue of practical programs that keep pace with industry tools.",
    "Learners who leave with projects, a portfolio and the confidence to face interviews.",
  ],
};
