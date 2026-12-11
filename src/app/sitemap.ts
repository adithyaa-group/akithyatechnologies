import type { MetadataRoute } from "next";
import { courses } from "@/lib/courses";
import { DOMAINS, domainOf } from "@/lib/domains";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/courses",
    "/about",
    "/faqs",
    "/contact",
    "/privacy",
    "/terms",
    ...courses.map((c) => `/courses/${c.slug}`),
    ...DOMAINS.filter((d) => courses.some((c) => domainOf(c.domain) === d)).map((d) => `/domains/${d.slug}`),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
