import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import PageHead from "@/components/PageHead";
import { courses, getCourse } from "@/lib/courses";
import { DOMAINS, domainOf } from "@/lib/domains";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact and Enquiries",
  description: "Send Akithya Technologies an enquiry about a flagship program or short course.",
  alternates: { canonical: "/contact" },
};

type Props = { searchParams: Promise<{ course?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { course } = await searchParams;
  const selected = typeof course === "string" && getCourse(course) ? course : "";
  const groups = DOMAINS.map((domain) => ({
    label: domain.name,
    options: courses
      .filter((c) => domainOf(c.domain) === domain)
      .map((c) => ({ slug: c.slug, label: c.code ? `${c.code} – ${c.title}` : c.title })),
  }));
  const hasDirect = site.email || site.phone || site.whatsapp || site.address;

  return (
    <>
      <PageHead title="Talk to Akithya" crumbs={[{ label: "Contact" }]}>
        <p>Tell us which course interests you and what you would like to know.</p>
      </PageHead>
      <section className="section">
        <div className={hasDirect ? "container detail" : "container narrow"}>
          <EnquiryForm key={selected} groups={groups} selected={selected} />
          {hasDirect && (
            <aside className="factbox">
              <h2>Contact directly</h2>
              <dl>
                {site.email && <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>}
                {site.phone && <div><dt>Phone</dt><dd><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></dd></div>}
                {site.whatsapp && <div><dt>WhatsApp</dt><dd><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">Start a chat</a></dd></div>}
                {site.address && <div><dt>Address</dt><dd>{site.address}</dd></div>}
              </dl>
            </aside>
          )}
        </div>
      </section>
    </>
  );
}
