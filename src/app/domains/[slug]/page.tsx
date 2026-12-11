import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CourseCard from "@/components/CourseCard";
import PageHead from "@/components/PageHead";
import { courses } from "@/lib/courses";
import { DOMAINS, domainOf } from "@/lib/domains";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => DOMAINS.map((d) => ({ slug: d.slug }));

const find = (slug: string) => DOMAINS.find((d) => d.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const domain = find((await params).slug);
  if (!domain) return {};
  const empty = !courses.some((c) => domainOf(c.domain) === domain);
  return {
    title: `${domain.name} Courses`,
    description: `${domain.name} training programs and courses from Akithya Technologies.`,
    alternates: { canonical: `/domains/${domain.slug}` },
    robots: empty ? { index: false, follow: true } : undefined,
  };
}

export default async function DomainPage({ params }: Props) {
  const domain = find((await params).slug);
  if (!domain) notFound();
  const list = courses.filter((c) => domainOf(c.domain) === domain);

  return (
    <>
      <PageHead title={`${domain.name} courses`} crumbs={[{ label: "Courses", href: "/courses" }, { label: domain.name }]}>
        <p>
          {list.length} {list.length === 1 ? "offering" : "offerings"}.
          {domain.slug === "ai-ml" && " The 14 AI & ML short courses are 6 fixed core courses and 8 optional specialization electives."}
        </p>
      </PageHead>
      <section className="section">
        <div className="container">
          {list.length ? (
            <div className="grid">
              {list.map((course) => <CourseCard key={course.slug} course={course} location="domain" />)}
            </div>
          ) : (
            <div className="empty">
              <h2>Course details for this domain are not online yet</h2>
              <p>Tell us what you want to learn and we will share the options.</p>
              <Link href="/contact" className="button">Enquire Now</Link>
              <Link href="/courses" className="button button-outline">See all courses</Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
