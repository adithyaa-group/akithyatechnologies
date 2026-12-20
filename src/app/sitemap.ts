import type { MetadataRoute } from "next";
import { courses } from "@/lib/courses";
import { DOMAINS, domainOf } from "@/lib/domains";
import { SERVICES } from "@/lib/services";
import { PROJECTS } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    "/education",
    "/courses",
    ...(PROJECTS.length ? ["/projects"] : []),
    "/about",
    "/faqs",
    "/contact",
    "/privacy",
    "/terms",
    ...SERVICES.map((s) => `/services/${s.slug}`),
    ...PROJECTS.map((p) => `/projects/${p.slug}`),
    ...courses.map((c) => `/courses/${c.slug}`),
    ...DOMAINS.filter((d) => courses.some((c) => domainOf(c.domain) === d)).map((d) => `/domains/${d.slug}`),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
