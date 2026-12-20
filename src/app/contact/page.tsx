import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import PageHead from "@/components/PageHead";
import { courses, getCourse } from "@/lib/courses";
import { DOMAINS, domainOf } from "@/lib/domains";
import { isEnquiryType, type EnquiryType } from "@/lib/enquiry-types";
import { SERVICES, getService } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact and Enquiries",
  description: "Send Akithya Technologies an enquiry about a service, a course, project mentorship or a collaboration.",
  alternates: { canonical: "/contact" },
};

type Params = Record<string, string | string[] | undefined>;
type Props = { searchParams: Promise<Params> };

const one = (value: string | string[] | undefined) => (typeof value === "string" ? value : "");

export default async function ContactPage({ searchParams }: Props) {
  const params = await searchParams;
  const courseSlug = one(params.course);
  const serviceSlug = one(params.service);
  const course = getCourse(courseSlug);
  const service = getService(serviceSlug);

  let type: EnquiryType = "General Enquiry";
  let interest = "";
  let source = "/contact";
  if (course) {
    type = "Programming and Technical Training";
    interest = `course:${course.slug}`;
    source = `/courses/${course.slug}`;
  } else if (service) {
    type = service.title as EnquiryType;
    interest = `service:${service.slug}`;
    source = `/services/${service.slug}`;
  } else {
    const requested = one(params.type);
    if (isEnquiryType(requested)) type = requested;
    const from = one(params.source);
    if (/^\/[A-Za-z0-9\-_/#]{0,100}$/.test(from)) source = from;
  }

  const groups = [
    { label: "Services", options: SERVICES.map((s) => ({ value: `service:${s.slug}`, label: s.title })) },
    ...DOMAINS.map((domain) => ({
      label: `Courses: ${domain.name}`,
      options: courses
        .filter((c) => domainOf(c.domain) === domain)
        .map((c) => ({ value: `course:${c.slug}`, label: c.code ? `${c.code} – ${c.title}` : c.title })),
    })).filter((g) => g.options.length),
  ];

  const hasDirect = site.email || site.phone || site.whatsapp || site.address;

  return (
    <>
      <PageHead title="Talk to Akithya" crumbs={[{ label: "Contact" }]}>
        <p>Tell us what you need. Choose the topic that fits and we will route your enquiry to the right person.</p>
      </PageHead>
      <section className="section">
        <div className={hasDirect ? "container detail" : "container narrow-wide"}>
          <EnquiryForm key={`${type}|${interest}`} groups={groups} initialType={type} initialInterest={interest} source={source} />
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
