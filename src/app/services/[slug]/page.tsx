import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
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
      </PageHead>
      <section className="section">
        <div className="container detail">
          <div className="course-body">
            <h2>Overview</h2>
            <p>{service.description}</p>
            <h2>What is included</h2>
            <ul className="ticks">{service.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <h2>How we work</h2>
            <p>We agree the scope with you before we start, say clearly what is and is not included, and reply to every enquiry.</p>
          </div>
          <aside className="factbox">
            <h2>Start a conversation</h2>
            <p>Tell us what you need and we will reply with an honest view of what is possible.</p>
            <Link href={`/contact?service=${service.slug}`} className="button">Enquire about this service</Link>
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
