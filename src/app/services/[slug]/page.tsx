import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import Photo from "@/components/Photo";
import ServiceEnquiryForm from "@/components/ServiceEnquiryForm";
import { servicePhoto } from "@/lib/photos";
import { SERVICES, getService } from "@/lib/services";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: service.title, description: service.summary, url: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const photo = servicePhoto(service.slug, 1200);
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.summary,
          provider: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
      <PageHead title={service.title} crumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}>
        <p>{service.summary}</p>
        <p className="head-action"><a href="#enquire" className="button">Enquire Now</a></p>
      </PageHead>
      <section className="section">
        <div className="container detail">
          <div className="course-body">
            {photo && (
              <div className="detail-media">
                <Photo src={photo.src} alt={photo.alt} />
              </div>
            )}
            <h2>About this service</h2>
            {service.details.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <h2>What is included</h2>
            <ul className="ticks">{service.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <h2>Who it is for</h2>
            <ul className="ticks">{service.audience.map((a) => <li key={a}>{a}</li>)}</ul>
            <h2>How we work</h2>
            <ol className="steps steps-4">
              <li><h3>Discuss</h3><p>You tell us what you need.</p></li>
              <li><h3>Agree scope</h3><p>We confirm what is and is not included.</p></li>
              <li><h3>Build</h3><p>We deliver in stages and share progress.</p></li>
              <li><h3>Hand over</h3><p>We deploy and explain how to use it.</p></li>
            </ol>
          </div>
          <aside className="factbox enquire-box" id="enquire">
            <h2>Enquire Now</h2>
            <p>Tell us what you need for {service.title}. We reply to every enquiry.</p>
            <ServiceEnquiryForm title={service.title} slug={service.slug} />
          </aside>
        </div>
      </section>
      <section className="section section-tint">
        <div className="container">
          <h2>Other services</h2>
          <ul className="domains">
            {others.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
