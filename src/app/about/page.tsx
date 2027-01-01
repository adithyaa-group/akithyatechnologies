import type { Metadata } from "next";
import Link from "next/link";
import EnquiryForm from "@/components/EnquiryForm";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import { company, EPIGRAPH, MISSION, VISION } from "@/lib/company";
import { catalogueFacts, courses, getCourse } from "@/lib/courses";
import { DOMAINS, domainOf } from "@/lib/domains";
import { EDUCATION_AREAS } from "@/lib/education";
import { isEnquiryType, type EnquiryType } from "@/lib/enquiry-types";
import { FAQS } from "@/lib/faqs";
import { SERVICES, getService } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About, FAQs and Enquiries",
  description: "About Akithya Technologies: who we are, what we do, our mission and vision, frequently asked questions, and how to send an enquiry.",
  alternates: { canonical: "/about" },
};

type Params = Record<string, string | string[] | undefined>;
type Props = { searchParams: Promise<Params> };

const one = (value: string | string[] | undefined) => (typeof value === "string" ? value : "");

const NAV = [
  { id: "about", label: "About us" },
  { id: "mission", label: "Mission and vision" },
  { id: "epigraph", label: "Epigraph" },
  { id: "faqs", label: "FAQs" },
  { id: "enquire", label: "Enquire now" },
];

export default async function AboutPage({ searchParams }: Props) {
  const params = await searchParams;
  const course = getCourse(one(params.course));
  const service = getService(one(params.service));

  let type: EnquiryType = "General Enquiry";
  let interest = "";
  let source = "/about";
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
  const facts: [string, string][] = [
    ["Brand", site.name],
    ["Tagline", site.brandLine.replace(/\.$/, "")],
    ["Part of", "Akithya Group"],
    ["Divisions", "2"],
    ...(company.legalName ? ([["Registered name", company.legalName]] as [string, string][]) : []),
    ...(company.founded ? ([["Established", company.founded]] as [string, string][]) : []),
    ...(company.location ? ([["Based in", company.location]] as [string, string][]) : []),
    ["Services", String(SERVICES.length)],
    ["Course offerings", String(catalogueFacts.total)],
    ["365-day flagship programs", String(catalogueFacts.flagship)],
  ];

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }} />
      <PageHead title="About Akithya Technologies" crumbs={[{ label: "About" }]}>
        <p>{site.brandLine} Who we are, what we do, and how to reach us.</p>
      </PageHead>
      <nav className="subnav" aria-label="On this page">
        <div className="container">
          {NAV.map((item) => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}
        </div>
      </nav>

      <section className="section anchor" id="about">
        <div className="container detail">
          <div className="about-copy">
            <p className="eyebrow">Company establishment</p>
            <h2>About the company</h2>
            <p>
              Akithya Technologies is part of Akithya Group. It was established as a single platform that brings two connected lines of work together: building software for clients, and teaching people how to build it. Technology services, formerly presented under the Akithya Solutions name, and our training catalogue now sit under one brand.
            </p>
            <p>
              Real project work shapes what we teach, and teaching keeps us close to the fundamentals. That is why the same team that builds websites and applications also runs flagship programs, short courses and project mentorship.
            </p>
            <h3>Who we are</h3>
            <p>
              We are a technology and education company for businesses, institutions, start-ups, students and professionals. Clients come to us to build something. Learners come to us to become good at building it. Both are served with the same emphasis on clear scope, practical work and honest communication.
            </p>
          </div>
          <aside className="factbox">
            <h2>At a glance</h2>
            <dl>
              {facts.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            <a href="#enquire" className="button">Enquire Now</a>
          </aside>
        </div>
        <div className="container about-work">
          <p className="eyebrow">What we do</p>
          <h2>Two divisions, one platform</h2>
          <div className="grid grid-2">
            <article className="card card-feature">
              <h3>Technology and Digital Solutions</h3>
              <p>We design and build digital products for clients and agree what is included before we start.</p>
              <ul className="ticks">{SERVICES.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul>
            </article>
            <article className="card card-feature">
              <h3>Education and Career Development</h3>
              <p>We train learners with a structured catalogue of {catalogueFacts.total} offerings and help them prepare for careers.</p>
              <ul className="ticks">{EDUCATION_AREAS.map((a) => <li key={a.slug}><Link href={`/education/${a.slug}`}>{a.title}</Link></li>)}</ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-tint anchor" id="mission">
        <div className="container">
          <p className="eyebrow">Direction</p>
          <h2>Our mission and vision</h2>
          <div className="grid grid-2">
            <article className="card card-feature">
              <h3>Our mission</h3>
              <p className="lead">{MISSION.lead}</p>
              <ul className="ticks">{MISSION.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </article>
            <article className="card card-feature">
              <h3>Our vision</h3>
              <p className="lead">{VISION.lead}</p>
              <ul className="ticks">{VISION.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </article>
          </div>
        </div>
      </section>

      <section className="epigraph anchor" id="epigraph" aria-labelledby="epigraph-title">
        <div className="container epigraph-grid">
          <div className="epigraph-text">
            <p className="eyebrow">From CEO&apos;s Desk</p>
            <h2 id="epigraph-title">Epigraph</h2>
            <blockquote>
              {EPIGRAPH.map((line) => <p key={line}>{line}</p>)}
            </blockquote>
            <p className="epigraph-by">
              <strong>{company.ceoName}, {company.ceoTitle}</strong>
            </p>
          </div>
          <div className="epigraph-art">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/ceo-epigraph.jpg" width={1122} height={1402} alt="A figure with a red cape and a glowing sword stands on a rock, facing a mountain path that climbs through battles to a golden trophy at the summit." loading="lazy" />
          </div>
        </div>
      </section>

      <section className="section anchor" id="faqs">
        <div className="container">
          <p className="eyebrow">Questions</p>
          <h2>Frequently asked questions</h2>
          <div className="faq-list">
            {FAQS.map(({ question, answer }) => (
              <details key={question} className="faq">
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          <p>Something else? <a href="#enquire">Ask us below</a>.</p>
        </div>
      </section>

      <section className="section section-tint anchor" id="enquire">
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h2>Talk to Akithya</h2>
          <p className="section-intro">Tell us what you need. Choose the topic that fits and we will route your enquiry to the right person.</p>
        </div>
        <div className="container detail">
          <EnquiryForm key={`${type}|${interest}`} groups={groups} initialType={type} initialInterest={interest} source={source} />
          <aside className="factbox">
            <h2>What happens next</h2>
            <ol className="steps-small">
              <li>Your enquiry is recorded with a reference number shown on screen.</li>
              <li>We read it and route it to the right team.</li>
              <li>We reply to the email address you provide.</li>
            </ol>
            {hasDirect && (
              <dl>
                {site.email && <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>}
                {site.phone && <div><dt>Phone</dt><dd><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></dd></div>}
                {site.whatsapp && <div><dt>WhatsApp</dt><dd><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">Start a chat</a></dd></div>}
                {site.address && <div><dt>Address</dt><dd>{site.address}</dd></div>}
              </dl>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
