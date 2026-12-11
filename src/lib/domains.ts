export const DOMAINS = [
  { name: "Web Development", slug: "web-development", labels: ["Web Development", "MERN Stack"] },
  { name: "Programming", slug: "programming", labels: ["Programming"] },
  { name: "Java", slug: "java", labels: ["Java Development", "Java Full Stack"] },
  { name: "Python", slug: "python", labels: ["Python Development", "Python Full Stack"] },
  { name: "Database", slug: "database", labels: ["Database"] },
  { name: "Systems", slug: "systems", labels: ["Systems"] },
  { name: "DevOps/Cloud", slug: "devops-cloud", labels: ["DevOps", "Cloud and DevOps"] },
  { name: "Data Analytics", slug: "data-analytics", labels: ["Data Analytics"] },
  { name: "AI & ML", slug: "ai-ml", labels: ["Artificial Intelligence & Machine Learning", "AI & ML", "Artificial Intelligence", "Machine Learning"] },
  { name: "Freelancing & Digital Skills", slug: "freelancing-digital-skills", labels: ["Freelancing & Digital Skills"] },
] as const;

export type DomainLabel = (typeof DOMAINS)[number]["labels"][number];

export const DOMAIN_LABELS: string[] = DOMAINS.flatMap((d) => [...d.labels]);

export const domainOf = (label: string) => DOMAINS.find((d) => (d.labels as readonly string[]).includes(label))!;
