import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CourseCard from "@/components/CourseCard";
import CourseView from "@/components/CourseView";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import { courses, getCourse, relatedCourses, typeLabel } from "@/lib/courses";
import { domainOf } from "@/lib/domains";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => courses.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = getCourse((await params).slug);
  if (!course) return {};
  const title = course.seoTitle ?? `${course.title} (${course.durationDays} days)`;
  const description =
    course.metaDescription ??
    `${course.title}: ${course.durationDays}-day ${course.type === "flagship" ? "flagship program" : "short course"} in ${course.domain} from ${site.name}. Enquire for details.`;
  return {
    title,
    description,
    alternates: { canonical: `/courses/${course.slug}` },
    openGraph: { title, description, url: `/courses/${course.slug}` },
  };
}

export default async function CoursePage({ params }: Props) {
  const course = getCourse((await params).slug);
  if (!course) notFound();

  const domain = domainOf(course.domain);
  const facts = [
    ["Course code", course.code],
    ["Type", typeLabel(course)],
    ["Duration", `${course.durationDays} days`],
    ["Domain", course.domain],
    ["Specialization", course.specialization],
    ["Status", course.status],
    ["Delivery mode", course.deliveryMode],
  ].filter(([, value]) => value);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: course.title,
          description: course.description ?? `${course.title}: ${course.durationDays}-day ${course.domain} course.`,
          ...(course.code ? { courseCode: course.code } : {}),
          provider: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
      <PageHead
        title={course.title}
        crumbs={[{ label: "Courses", href: "/courses" }, { label: domain.name, href: `/domains/${domain.slug}` }, { label: course.title }]}
      >
        <p>{typeLabel(course)} · {course.durationDays} days{course.code ? ` · ${course.code}` : ""}</p>
      </PageHead>

      <section className="section">
        <div className="container detail">
          <div className="course-body">
            {course.description && (<><h2>Overview</h2><p>{course.description}</p></>)}
            {course.audience && (<><h2>Who it is for</h2><p>{course.audience}</p></>)}
            {course.prerequisites && (<><h2>Prerequisites</h2><p>{course.prerequisites}</p></>)}
            {course.curriculum?.length ? (
              <>
                <h2>Curriculum</h2>
                <ol className="modules">
                  {course.curriculum.map((item) => {
                    const [name, ...topics] = item.split(": ");
                    return (
                      <li key={item}>
                        <h3>{name}</h3>
                        {topics.length > 0 && <p>{topics.join(": ")}</p>}
                      </li>
                    );
                  })}
                </ol>
              </>
            ) : null}
            {course.tools?.length ? (<><h2>Tools and technologies</h2><ul className="tags">{course.tools.map((item) => <li key={item}>{item}</li>)}</ul></>) : null}
            {course.outcomes?.length ? (<><h2>What you will be able to do</h2><ul>{course.outcomes.map((item) => <li key={item}>{item}</li>)}</ul></>) : null}
            <h2>Ask about this course</h2>
            <p>The syllabus may be updated. Contact us to confirm the current curriculum, delivery mode and batch dates.</p>
            <CourseView course={course} url={`${site.url}/courses/${course.slug}`} />
          </div>
          <aside className="factbox">
            <h2>Course details</h2>
            <dl>
              {facts.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            <Link href={`/contact?course=${course.slug}`} className="button">Enquire about this course</Link>
          </aside>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <h2>Related courses</h2>
          <div className="grid">
            {relatedCourses(course).map((item) => (
              <CourseCard key={item.slug} course={item} location="related" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
