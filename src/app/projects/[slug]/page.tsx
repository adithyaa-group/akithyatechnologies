import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import { PROJECTS, getProject } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => (PROJECTS.length ? PROJECTS.map((p) => ({ slug: p.slug })) : [{ slug: "none" }]);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return { title: project.title, description: project.description.slice(0, 160), alternates: { canonical: `/projects/${project.slug}` } };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return (
    <>
      <PageHead title={project.title} crumbs={[{ label: "Projects", href: "/projects" }, { label: project.title }]}>
        <p>{project.category}</p>
      </PageHead>
      <section className="section">
        <div className="container prose">
          <p>{project.description}</p>
          {project.technologies.length > 0 && <ul className="tags">{project.technologies.map((t) => <li key={t}>{t}</li>)}</ul>}
          <p className="actions" style={{ marginTop: "1.5rem" }}>
            {project.liveUrl && <a className="button" href={project.liveUrl} target="_blank" rel="noopener noreferrer">View live</a>}
            {project.repositoryUrl && <a className="button button-outline" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">Repository</a>}
          </p>
        </div>
      </section>
    </>
  );
}
