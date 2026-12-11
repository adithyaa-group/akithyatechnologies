"use client";

import Link from "next/link";
import { track } from "@/lib/analytics";
import type { Course } from "@/lib/courses";

export default function CourseCard({ course, location }: { course: Course; location: string }) {
  const cta = (label: string) => () =>
    track("click_course_cta", { course_code: course.code ?? course.slug, page_location: location, CTA_label: label });

  return (
    <article className={course.durationDays === 365 ? "card card-flagship" : "card"}>
      <div className="card-top">
        <span className="duration">{course.durationDays} days</span>
        {course.code && <span className="code">{course.code}</span>}
      </div>
      <h3>
        <Link href={`/courses/${course.slug}`} onClick={cta("title")}>{course.title}</Link>
      </h3>
      {course.specialization && <p className="card-spec">{course.specialization}</p>}
      <dl className="card-meta">
        <div><dt>Domain</dt><dd>{course.domain}</dd></div>
        <div><dt>Status</dt><dd>{course.status}</dd></div>
      </dl>
      <div className="card-actions">
        <Link href={`/courses/${course.slug}`} onClick={cta("View details")}>
          View details<span className="sr-only"> for {course.title}</span>
        </Link>
        <Link href={`/contact?course=${course.slug}`} onClick={cta("Enquire")}>
          Enquire<span className="sr-only"> about {course.title}</span>
        </Link>
      </div>
    </article>
  );
}
