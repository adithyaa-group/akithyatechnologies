import { z } from "zod";
import raw from "../../data/courses.json";
import { DOMAIN_LABELS, domainOf, type DomainLabel } from "./domains";

const courseSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  code: z.string().regex(/^[A-Z]{3}$/).optional(),
  title: z.string().min(2),
  type: z.enum(["flagship", "short"]),
  durationDays: z.union([z.literal(30), z.literal(45), z.literal(365)]),
  domain: z.enum(DOMAIN_LABELS as [DomainLabel, ...DomainLabel[]]),
  status: z.enum(["Fixed", "Optional", "Program Offering"]),
  published: z.boolean(),
  specialization: z.string().optional(),
  description: z.string().optional(),
  outcomes: z.array(z.string()).optional(),
  curriculum: z.array(z.string()).optional(),
  prerequisites: z.string().optional(),
  audience: z.string().optional(),
  tools: z.array(z.string()).optional(),
  deliveryMode: z.string().optional(),
  seoTitle: z.string().optional(),
  metaDescription: z.string().optional(),
});

export type Course = z.infer<typeof courseSchema>;

const all = z
  .array(courseSchema)
  .superRefine((list, ctx) => {
    for (const key of ["slug", "code"] as const) {
      const values = list.map((c) => c[key]).filter(Boolean);
      const duplicate = values.find((v, i) => values.indexOf(v) !== i);
      if (duplicate) ctx.addIssue({ code: "custom", message: `Duplicate course ${key}: ${duplicate}` });
    }
  })
  .parse(raw);

export const courses = all.filter((c) => c.published);

export const catalogueFacts = { total: 57, flagship: 8, short: 49, thirtyDay: 24, fortyFiveDay: 25 };

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);

export const typeLabel = (course: Course) => (course.type === "flagship" ? "365-Day Flagship Program" : "Short Course");

const score = (item: Course, base: Course) =>
  Number(domainOf(item.domain) === domainOf(base.domain)) * 2 + Number(item.type === base.type);

export const relatedCourses = (course: Course, limit = 3) =>
  courses
    .filter((c) => c.slug !== course.slug)
    .sort((a, b) => score(b, course) - score(a, course))
    .slice(0, limit);
