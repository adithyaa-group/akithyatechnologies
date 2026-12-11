import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { catalogueFacts } from "@/lib/courses";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "About Akithya Technologies and the structure of its technical training catalogue.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHead title="About Akithya Technologies" crumbs={[{ label: "About" }]}>
        <p>{site.brandLine}</p>
      </PageHead>
      <section className="section">
        <div className="container prose">
          <p>Akithya Technologies offers structured technical training for students, early-career learners and people building digital and freelancing skills.</p>
          <h2>How the catalogue is organised</h2>
          <ul>
            <li>{catalogueFacts.total} offerings in total.</li>
            <li>{catalogueFacts.flagship} flagship programs, each listed as 365 days.</li>
            <li>{catalogueFacts.short} short courses: {catalogueFacts.thirtyDay} listed as 30 days and {catalogueFacts.fortyFiveDay} as 45 days.</li>
            <li>14 AI &amp; ML short courses (6 fixed, 8 optional).</li>
            <li>9 fixed courses in Freelancing &amp; Digital Skills.</li>
          </ul>
          <p><Link href="/courses" className="button">Explore Courses</Link></p>
        </div>
      </section>
    </>
  );
}
