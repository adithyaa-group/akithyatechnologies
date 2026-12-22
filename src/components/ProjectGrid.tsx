"use client";

import { useMemo, useState } from "react";
import { projectPhoto } from "@/lib/photos";
import { SPECIALIZATIONS, type Project } from "@/lib/projects";
import Photo from "./Photo";

type Props = { projects: Project[]; showLevel?: boolean };

export default function ProjectGrid({ projects, showLevel = false }: Props) {
  const [spec, setSpec] = useState<string>("All");
  const [level, setLevel] = useState<"all" | "mini" | "major">("all");

  const visible = useMemo(
    () => projects.filter((p) => (spec === "All" || p.specialization === spec) && (level === "all" || p.level === level)),
    [projects, spec, level],
  );

  const indexInGroup = useMemo(() => {
    const counts: Record<string, number> = {};
    const result = new Map<string, number>();
    for (const p of projects) {
      const key = p.specialization;
      counts[key] = (counts[key] ?? -1) + 1;
      result.set(p.slug, counts[key]);
    }
    return result;
  }, [projects]);

  const chip = (label: string, active: boolean, onClick: () => void) => (
    <button key={label} type="button" className={active ? "chip is-active" : "chip"} aria-pressed={active} onClick={onClick}>
      {label}
    </button>
  );

  return (
    <div>
      {showLevel && (
        <div className="chips" role="group" aria-label="Project level">
          {chip("All projects", level === "all", () => setLevel("all"))}
          {chip("Mini projects", level === "mini", () => setLevel("mini"))}
          {chip("Major projects", level === "major", () => setLevel("major"))}
        </div>
      )}
      <div className="chips" role="group" aria-label="Specialization">
        {chip("All", spec === "All", () => setSpec("All"))}
        {SPECIALIZATIONS.map((s) => chip(s, spec === s, () => setSpec(s)))}
      </div>
      <p className="result-count" role="status">{visible.length} {visible.length === 1 ? "project" : "projects"}</p>
      <div className="grid grid-2c">
        {visible.map((p) => {
          const photo = projectPhoto(p.specialization, (indexInGroup.get(p.slug) ?? 0) + (p.level === "major" ? 3 : 0));
          return (
            <article key={p.slug} className="card">
              <span className="card-media" aria-hidden="true"><Photo src={photo.src} alt="" /></span>
              <div className="card-top">
                <span className="duration">{p.level === "mini" ? "Mini project" : "Major project"}</span>
                <span className="code">{p.specialization}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <ul className="tags tags-small">{p.technologies.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}
