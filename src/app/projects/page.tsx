import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import Photo from "@/components/Photo";
import ProjectGrid from "@/components/ProjectGrid";
import ServiceEnquiryForm from "@/components/ServiceEnquiryForm";
import { PROJECTS, SPECIALIZATIONS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: `${PROJECTS.length} mini and major project topics, 50 for each specialization, with complete pipelines, mentored by Akithya Technologies.`,
  alternates: { canonical: "/projects" },
};

const LEVELS = [
  { level: "mini", label: "Mini" },
  { level: "major", label: "Major" },
] as const;

const options = LEVELS.flatMap(({ level, label }) =>
  SPECIALIZATIONS.map((spec) => ({
    group: `${label} projects - ${spec}`,
    items: PROJECTS.filter((p) => p.level === level && p.specialization === spec).map((p) => `${label} - ${spec} - ${p.title}`),
  })),
);

export default function ProjectsPage() {
  const perSpec = Math.round(PROJECTS.length / (SPECIALIZATIONS.length * 2));
  return (
    <>
      <PageHead title="Projects" crumbs={[{ label: "Projects" }]}>
        <p>{PROJECTS.length} project topics: {perSpec} mini and {perSpec} major for each specialization. Each one covers a complete pipeline, from requirements to deployment.</p>
        <p className="head-action"><a href="#enquire" className="button">Enquire Now</a></p>
      </PageHead>
      <section className="section">
        <div className="container detail">
          <div className="course-body">
            <div className="detail-media">
              <Photo src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=70" alt="A team working together around laptops" />
            </div>
            <h2>How project mentorship works</h2>
            <p>These are project topics we mentor, built with technologies widely used in industry. Each topic lists the stages of its pipeline, so you can see the full path from problem to deployed solution.</p>
            <ul className="ticks">
              <li>Mini projects are focused, end-to-end builds with a working pipeline.</li>
              <li>Major projects are larger, with architecture, testing, deployment and documentation.</li>
              <li>Pick a topic below, or bring your own idea and we will shape it with you.</li>
            </ul>
            <p>
              Read more about <Link href="/education/mini-project-mentorship">mini project mentorship</Link> and{" "}
              <Link href="/education/major-project-mentorship">major project mentorship</Link>.
            </p>
          </div>
          <aside className="factbox enquire-box" id="enquire">
            <h2>Enquire Now</h2>
            <p>Tell us which project you are interested in. We reply to every enquiry.</p>
            <ServiceEnquiryForm
              title="Projects"
              slug="projects"
              kind="Projects"
              path="/projects"
              typeOptions={["Mini Project Mentorship", "Major Project Mentorship"]}
              options={options}
              optionLabel="Project you are interested in"
            />
          </aside>
        </div>
      </section>
      <section className="section section-tint area-list">
        <div className="container">
          <ProjectGrid projects={PROJECTS} showLevel />
        </div>
      </section>
    </>
  );
}
