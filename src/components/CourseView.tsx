"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";
import type { Course } from "@/lib/courses";

export default function CourseView({ course, url }: { course: Course; url: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    track("view_course", {
      course_code: course.code ?? course.slug,
      course_title: course.title,
      domain: course.domain,
      duration: course.durationDays,
      status: course.status,
    });
  }, [course]);

  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: course.title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
      }
    } catch {}
  }

  return (
    <button type="button" className="link-button" onClick={share}>
      {copied ? "Link copied" : "Share this course"}
    </button>
  );
}
