import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import Photo from "@/components/Photo";
import { EDUCATION_AREAS } from "@/lib/education";
import { areaPhoto } from "@/lib/photos";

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
          <div className="grid grid-3">
            {EDUCATION_AREAS.map((area) => {
              const photo = areaPhoto(area.slug);
              return (
                <article key={area.slug} className="card">
                  {photo && (
                    <Link href={`/education/${area.slug}`} className="card-media" tabIndex={-1} aria-hidden="true">
                      <Photo src={photo.src} alt="" />
                    </Link>
                  )}
                  <h3><Link href={`/education/${area.slug}`}>{area.title}</Link></h3>
                  <p>{area.text}</p>
                  <ul className="ticks ticks-small">{area.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <div className="card-actions">
                    <Link href={`/education/${area.slug}`} className="button button-small">
                      Browse the catalogue<span className="sr-only"> for {area.title}</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
