import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { EDUCATION_AREAS } from "@/lib/education";

export const metadata: Metadata = {
  title: "Education and Career Development",
  description: "CRT and placement preparation, technical training, mini and major project mentorship and career readiness from Akithya Technologies.",
  alternates: { canonical: "/education" },
};

export default function EducationPage() {
  return (
    <>
      <PageHead title="Education and Career Development" crumbs={[{ label: "Education" }]}>
        <p>Programs that take learners from fundamentals to project work and career readiness.</p>
      </PageHead>
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            {EDUCATION_AREAS.map((area) => (
              <article key={area.id} id={area.id} className="card">
                <h3>{area.title}</h3>
                <p>{area.text}</p>
                <ul className="ticks">{area.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <div className="card-actions">
                  <Link href={`/contact?type=${encodeURIComponent(area.type)}&source=${encodeURIComponent(`/education#${area.id}`)}`}>
                    Enquire<span className="sr-only"> about {area.title}</span>
                  </Link>
                  {area.link && <Link href={area.link.href}>{area.link.label}</Link>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
