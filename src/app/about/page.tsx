import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { catalogueFacts } from "@/lib/courses";
import { SERVICES } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "About Akithya Technologies: software development services and technical education under one roof.",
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
          <p>Akithya Technologies works in two connected areas: building software for clients, and teaching people how to build it. The two feed each other. Real project work shapes what we teach, and teaching keeps us close to the fundamentals.</p>
          <h2>Technology and Digital Solutions</h2>
          <p>{SERVICES.length} services: {SERVICES.map((s) => s.title).join(", ")}.</p>
          <p><Link href="/services">See all services</Link></p>
          <h2>Education and Career Development</h2>
          <p>CRT and placement preparation, technical training, mini and major project mentorship and career readiness, built around a structured course catalogue.</p>
          <h2>How the catalogue is organised</h2>
          <ul>
            <li>{catalogueFacts.total} offerings in total.</li>
            <li>{catalogueFacts.flagship} flagship programs, each listed as 365 days.</li>
            <li>{catalogueFacts.short} short courses: {catalogueFacts.thirtyDay} listed as 30 days and {catalogueFacts.fortyFiveDay} as 45 days.</li>
            <li>14 AI &amp; ML short courses (6 fixed, 8 optional).</li>
            <li>9 fixed courses in Freelancing &amp; Digital Skills.</li>
          </ul>
          <h2>How we work</h2>
          <p>We agree scope before we start, say clearly what is and is not included, and reply to every enquiry.</p>
          <p className="actions"><Link href="/contact" className="button">Enquire Now</Link><Link href="/courses" className="button button-outline">Explore Courses</Link></p>
        </div>
      </section>
    </>
  );
}
