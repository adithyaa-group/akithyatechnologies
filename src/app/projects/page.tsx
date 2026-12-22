import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import ProjectGrid from "@/components/ProjectGrid";
import { PROJECTS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "100 mini and major project topics across CSE, AI and ML, AI and DS, Data Science, IT, Cyber Security, IoT and Cloud Computing, mentored by Akithya Technologies.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHead title="Projects" crumbs={[{ label: "Projects" }]}>
        <p>{PROJECTS.length} mini and major project topics across CSE and its specializations. These are topics we mentor, built with technologies widely used in industry.</p>
      </PageHead>
      <section className="section">
        <div className="container">
          <ProjectGrid projects={PROJECTS} showLevel />
          <div className="empty" style={{ marginTop: "2.5rem" }}>
            <h2>Want guidance on a project?</h2>
            <p>Choose a topic or bring your own idea. We will tell you what is realistic.</p>
            <Link href="/education/mini-project-mentorship" className="button">Mini project mentorship</Link>
            <Link href="/education/major-project-mentorship" className="button button-outline">Major project mentorship</Link>
          </div>
        </div>
      </section>
    </>
  );
}
