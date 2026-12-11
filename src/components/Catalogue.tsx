"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import type { Course } from "@/lib/courses";
import { DOMAINS } from "@/lib/domains";
import CourseCard from "./CourseCard";

const PAGE_SIZE = 12;

const filters = [
  { key: "duration", label: "Duration", options: [["30", "30 days"], ["45", "45 days"], ["365", "365 days"]] },
  { key: "type", label: "Course type", options: [["flagship", "365-Day Flagship Program"], ["short", "Short Course"]] },
  { key: "domain", label: "Domain", options: DOMAINS.map((d) => [d.slug, d.name]) },
  { key: "status", label: "Status", options: [["Fixed", "Fixed"], ["Optional", "Optional"], ["Program Offering", "Program Offering"]] },
];

export default function Catalogue({ courses }: { courses: Course[] }) {
  const params = useSearchParams();
  const [visible, setVisible] = useState(PAGE_SIZE);

  const query = params.get("q") ?? "";
  const sort = params.get("sort") ?? "featured";
  const duration = params.get("duration") ?? "";
  const type = params.get("type") ?? "";
  const domain = params.get("domain") ?? "";
  const status = params.get("status") ?? "";

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const domainName = DOMAINS.find((d) => d.slug === domain)?.name;
    const list = courses.filter((course) => {
      const haystack = [course.title, course.code, course.domain, course.specialization].join(" ").toLowerCase();
      return (
        words.every((word) => haystack.includes(word)) &&
        (!duration || String(course.durationDays) === duration) &&
        (!type || course.type === type) &&
        (!domain || course.domain === domainName) &&
        (!status || course.status === status)
      );
    });
    if (sort === "name") list.sort((a, b) => a.title.localeCompare(b.title));
    else if (sort === "duration") list.sort((a, b) => a.durationDays - b.durationDays || a.title.localeCompare(b.title));
    else list.sort((a, b) => Number(b.type === "flagship") - Number(a.type === "flagship"));
    return list;
  }, [courses, query, sort, duration, type, domain, status]);

  const resultCount = useRef(results.length);
  resultCount.current = results.length;

  useEffect(() => {
    if (!query) return;
    const timer = setTimeout(() => track("search_catalogue", { query_length: query.length, result_count: resultCount.current }), 800);
    return () => clearTimeout(timer);
  }, [query]);

  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const search = next.toString();
    window.history.replaceState(null, "", search ? `?${search}` : window.location.pathname);
    setVisible(PAGE_SIZE);
    if (key !== "q" && key !== "sort" && value) track("filter_catalogue", { filter_type: key, filter_value: value });
  }

  function clear() {
    window.history.replaceState(null, "", window.location.pathname);
    setVisible(PAGE_SIZE);
  }

  const values: Record<string, string> = { duration, type, domain, status };
  const active = [query, duration, type, domain, status].some(Boolean);

  return (
    <>
      <form className="filters" role="search" onSubmit={(event) => event.preventDefault()}>
        <label className="filters-search">
          Search
          <input type="search" value={query} placeholder="Course name, code or domain" onChange={(e) => update("q", e.target.value)} />
        </label>
        {filters.map((filter) => (
          <label key={filter.key}>
            {filter.label}
            <select value={values[filter.key]} onChange={(e) => update(filter.key, e.target.value)}>
              <option value="">All</option>
              {filter.options.map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
        ))}
        <label>
          Sort by
          <select value={sort} onChange={(e) => update("sort", e.target.value === "featured" ? "" : e.target.value)}>
            <option value="featured">Featured</option>
            <option value="name">Name A–Z</option>
            <option value="duration">Duration</option>
          </select>
        </label>
      </form>

      <div className="results-bar">
        <p role="status">{results.length} {results.length === 1 ? "course" : "courses"}</p>
        {active && <button type="button" className="link-button" onClick={clear}>Clear search and filters</button>}
      </div>

      {results.length ? (
        <div className="grid">
          {results.slice(0, visible).map((course) => (
            <CourseCard key={course.slug} course={course} location="catalogue" />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>No courses match</h2>
          <p>Try fewer filters, or tell us what you want to learn.</p>
          <button type="button" className="button" onClick={clear}>Show all courses</button>
          <Link href="/contact" className="button button-outline">Ask us</Link>
        </div>
      )}

      {visible < results.length && (
        <p className="more">
          <button type="button" className="button button-outline" onClick={() => setVisible(visible + PAGE_SIZE)}>Show more courses</button>
        </p>
      )}
    </>
  );
}
