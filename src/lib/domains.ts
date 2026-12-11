export const DOMAINS = [
  { name: "Web Development", slug: "web-development" },
  { name: "Programming", slug: "programming" },
  { name: "Java", slug: "java" },
  { name: "Python", slug: "python" },
  { name: "Database", slug: "database" },
  { name: "Systems", slug: "systems" },
  { name: "DevOps/Cloud", slug: "devops-cloud" },
  { name: "Data Analytics", slug: "data-analytics" },
  { name: "AI & ML", slug: "ai-ml" },
  { name: "Freelancing & Digital Skills", slug: "freelancing-digital-skills" },
] as const;

export type DomainName = (typeof DOMAINS)[number]["name"];
