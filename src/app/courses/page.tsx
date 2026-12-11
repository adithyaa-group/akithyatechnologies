import type { Metadata } from "next";
import Link from "next/link";
import Catalogue from "@/components/Catalogue";
import PageHead from "@/components/PageHead";
import { catalogueFacts, courses } from "@/lib/courses";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const filtered = Object.keys(await searchParams).length > 0;
  return {
    title: "Courses",
    description: "Search and filter Akithya Technologies' 365-day flagship programs and short courses by domain, duration and status.",
    alternates: { canonical: "/courses" },
    robots: filtered ? { index: false, follow: true } : undefined,
  };
}

export default async function CoursesPage({ searchParams }: Props) {
  await searchParams;
  return (
    <>
      <PageHead title="Courses" crumbs={[{ label: "Courses" }]}>
        <p>{courses.length} offerings. Program Offering marks a 365-day flagship program, Fixed marks a set course, and Optional marks an AI &amp; ML specialization elective.</p>
      </PageHead>
      <section className="section">
        <div className="container">
          {courses.length < catalogueFacts.total && (
            <p className="notice">
              {courses.length} of our {catalogueFacts.total} offerings are listed online. <Link href="/contact">Ask us about the others</Link>.
            </p>
          )}
          <Catalogue courses={courses} />
        </div>
      </section>
    </>
  );
}
