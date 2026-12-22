import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CourseCard from "@/components/CourseCard";
import Photo from "@/components/Photo";
import { catalogueFacts, courses } from "@/lib/courses";
import { DOMAINS } from "@/lib/domains";
import { domainPhoto, servicePhoto } from "@/lib/photos";
import { SERVICES } from "@/lib/services";
import { site } from "@/lib/site";
import emblem from "../../public/brand/emblem.png";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const steps = [
  { title: "Discover", text: "Browse our services and courses to see what fits." },
  { title: "Enquire", text: "Send one enquiry. Starting from a service or course page fills in the context for you." },
  { title: "Review", text: "Our team reads every enquiry and routes it to the right person." },
  { title: "Discuss", text: "We reply to talk through scope, content or next steps." },
  { title: "Follow up", text: "We keep in touch until you have what you need." },
];

export default function Home() {
  const flagship = courses.filter((c) => c.type === "flagship");

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="hero-brandline">{site.brandLine}</p>
            <h1>Build Software. Build Skills.</h1>
            <p className="hero-lead">
              We build websites, web applications and custom software for clients, and train learners through structured courses, placement preparation and project mentorship.
            </p>
            <div className="actions">
              <Link href="/services" className="button">Explore Services</Link>
              <Link href="/courses" className="button button-ghost">Explore Courses</Link>
            </div>
          </div>
          <Image src={emblem} alt="" className="hero-emblem" sizes="(max-width: 960px) 260px, 440px" priority />
        </div>
      </section>

      <section className="stats">
        <dl className="container">
          <div><dt>Technology services</dt><dd>{SERVICES.length}</dd></div>
          <div><dt>Course offerings</dt><dd>{catalogueFacts.total}</dd></div>
          <div><dt>365-day flagship programs</dt><dd>{catalogueFacts.flagship}</dd></div>
          <div><dt>Course domains</dt><dd>{DOMAINS.length}</dd></div>
        </dl>
      </section>

      <section className="section">
        <div className="container">
          <h2>Two divisions, one team</h2>
          <div className="grid grid-2">
            <article className="card card-feature">
              <h3>Technology and Digital Solutions</h3>
              <p>Websites, web applications, custom software and technical project development for businesses, institutions and individuals.</p>
              <div className="card-actions"><Link href="/services">See services</Link><Link href="/contact?type=Website%20Development">Enquire</Link></div>
            </article>
            <article className="card card-feature">
              <h3>Education and Career Development</h3>
              <p>Programming courses, CRT and placement preparation, and mini and major project mentorship.</p>
              <div className="card-actions"><Link href="/education">See programs</Link><Link href="/courses">Browse courses</Link></div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>Services</h2>
              <p>What we build for clients.</p>
            </div>
            <Link href="/services">All services</Link>
          </div>
          <div className="grid grid-3">
            {SERVICES.map((service) => {
              const photo = servicePhoto(service.slug);
              return (
              <article key={service.slug} className="card">
                {photo && (
                  <Link href={`/services/${service.slug}`} className="card-media" tabIndex={-1} aria-hidden="true">
                    <Photo src={photo.src} alt="" />
                  </Link>
                )}
                <h3><Link href={`/services/${service.slug}`}>{service.title}</Link></h3>
                <p>{service.summary}</p>
                <ul className="ticks ticks-small">
                  {service.features.slice(0, 3).map((f) => <li key={f}>{f}</li>)}
                </ul>
                <div className="card-actions">
                  <Link href={`/services/${service.slug}`}>Know More<span className="sr-only"> about {service.title}</span></Link>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>Flagship programs</h2>
              <p>Year-long, job-oriented programs.</p>
            </div>
            <Link href="/courses">View the catalogue</Link>
          </div>
          <div className="grid grid-4">
            {flagship.map((course) => (
              <CourseCard key={course.slug} course={course} location="home" withPhoto />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <h2>Browse courses by domain</h2>
          <p>Industry-focused training in Full Stack Development, AI &amp; ML, DevOps, Data Analytics and Freelancing skills.</p>
          <ul className="domain-grid">
            {DOMAINS.map((domain) => {
              const photo = domainPhoto(domain.slug);
              return (
                <li key={domain.slug}>
                  <Link href={`/domains/${domain.slug}`} className="domain-tile">
                    {photo && <span className="tile-media" aria-hidden="true"><Photo src={photo.src} alt="" /></span>}
                    <span className="tile-label">{domain.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>How it works</h2>
          <ol className="steps steps-5">
            {steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Have an idea or a goal?</h2>
          <p>Tell us what you are looking for. We will reply with an honest view of what is possible.</p>
          <Link href="/contact" className="button">Enquire Now</Link>
        </div>
      </section>
    </>
  );
}
