import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { PROJECTS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects built and mentored by Akithya Technologies.",
  alternates: { canonical: "/projects" },
  robots: PROJECTS.length ? undefined : { index: false, follow: true },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHead title="Projects" crumbs={[{ label: "Projects" }]}>
        <p>Work built and mentored by our team.</p>
      </PageHead>
      <section className="section">
        <div className="container">
          {PROJECTS.length ? (
            <div className="grid">
              {PROJECTS.map((project) => (
                <article key={project.slug} className="card">
                  <div className="card-top"><span className="duration">{project.category}</span></div>
                  <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
                  <p>{project.description.length > 150 ? `${project.description.slice(0, 150)}…` : project.description}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty">
              <h2>Our project showcase is on the way</h2>
              <p>Meanwhile, tell us about the project you have in mind.</p>
              <Link href="/contact?service=technical-project-development" className="button">Enquire about a project</Link>
              <Link href="/services" className="button button-outline">See our services</Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
