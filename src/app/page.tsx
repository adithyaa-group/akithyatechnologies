import type { Metadata } from "next";
import Link from "next/link";
import CourseCard from "@/components/CourseCard";
import { catalogueFacts, courses } from "@/lib/courses";
import { DOMAINS } from "@/lib/domains";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const steps = [
  { title: "Explore", text: "Search the catalogue by course name, domain or duration." },
  { title: "Compare", text: "Check each course's duration, domain and catalogue status." },
  { title: "Enquire", text: "Send us the course you are interested in, along with your questions." },
  { title: "Follow up", text: "Our team contacts you with the details you asked about." },
];

export default function Home() {
  const flagship = courses.filter((c) => c.type === "flagship");

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="hero-brandline">{site.brandLine}</p>
            <h1>Build Skills. Shape Your Future.</h1>
            <p className="hero-lead">
              Explore structured technical learning across Full Stack Development, AI &amp; ML, DevOps, Data Analytics, and digital freelancing skills.
            </p>
            <div className="actions">
              <Link href="/courses" className="button">Explore Courses</Link>
              <Link href="/contact" className="button button-ghost">Talk to Akithya</Link>
            </div>
          </div>
          <nav className="index-panel" aria-label="365-day programs">
            <h2>365-day programs</h2>
            <ul>
              {flagship.map((course) => (
                <li key={course.slug}>
                  <Link href={`/courses/${course.slug}`}>
                    <span>{course.title}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="stats">
        <dl className="container">
          <div><dt>Total offerings</dt><dd>{catalogueFacts.total}</dd></div>
          <div><dt>365-day flagship programs</dt><dd>{catalogueFacts.flagship}</dd></div>
          <div><dt>30-day short courses</dt><dd>{catalogueFacts.thirtyDay}</dd></div>
          <div><dt>45-day short courses</dt><dd>{catalogueFacts.fortyFiveDay}</dd></div>
        </dl>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Flagship programs</h2>
            <Link href="/courses">View the catalogue</Link>
          </div>
          <div className="grid grid-4">
            {flagship.map((course) => (
              <CourseCard key={course.slug} course={course} location="home" />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <h2>Browse by domain</h2>
          <ul className="domains">
            {DOMAINS.map((domain) => (
              <li key={domain.slug}><Link href={`/domains/${domain.slug}`}>{domain.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>How to choose your course</h2>
          <ol className="steps">
            {steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Not sure where to start?</h2>
          <p>Tell us your background and what you want to learn.</p>
          <Link href="/contact" className="button">Enquire Now</Link>
        </div>
      </section>
    </>
  );
}
