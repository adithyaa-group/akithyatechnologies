import { z } from "zod";
import raw from "../../data/projects.json";

export const SPECIALIZATIONS = ["CSE", "AI & ML", "AI & DS", "Data Science", "IT", "Cyber Security", "IoT", "Cloud Computing"] as const;
export type Specialization = (typeof SPECIALIZATIONS)[number];
export type Level = "mini" | "major";

export type Project = {
  slug: string;
  title: string;
  level: Level;
  specialization: Specialization;
  category: string;
  description: string;
  pipeline: string[];
  technologies: string[];
  liveUrl?: string;
  repositoryUrl?: string;
};

const rowSchema = z.object({
  level: z.enum(["mini", "major"]),
  specialization: z.enum(SPECIALIZATIONS),
  title: z.string().min(5).max(100),
  description: z.string().min(20).max(260),
  pipeline: z.array(z.string().min(2).max(40)).min(4).max(8),
  tech: z.array(z.string().min(1).max(40)).min(3).max(8),
});

const slugify = (text: string) =>
  text.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const rows = z
  .array(rowSchema)
  .superRefine((list, ctx) => {
    const seen = new Set<string>();
    for (const row of list) {
      const key = `${row.level}-${slugify(row.title)}`;
      if (seen.has(key)) ctx.addIssue({ code: "custom", message: `Duplicate project: ${row.level} ${row.title}` });
      seen.add(key);
    }
  })
  .parse(raw);

// Edit data/projects.json to add or change projects. They appear on the Projects page and the mentorship pages.
export const PROJECTS: Project[] = rows.map((row) => ({
  slug: `${row.level}-${slugify(row.title)}`,
  title: row.title,
  level: row.level,
  specialization: row.specialization,
  category: row.specialization,
  description: row.description,
  pipeline: row.pipeline,
  technologies: row.tech,
}));

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const projectsByLevel = (level: Level) => PROJECTS.filter((p) => p.level === level);
