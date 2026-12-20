import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Website development, web applications, custom software, technical projects, portfolios and technical freelancing from Akithya Technologies.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHead title="Services" crumbs={[{ label: "Services" }]}>
        <p>Technology and digital solutions for businesses, institutions, students and professionals.</p>
      </PageHead>
      <section className="section">
        <div className="container">
          <div className="grid">
            {SERVICES.map((service) => (
              <article key={service.slug} className="card">
                <h3><Link href={`/services/${service.slug}`}>{service.title}</Link></h3>
                <p>{service.summary}</p>
                <div className="card-actions">
                  <Link href={`/services/${service.slug}`}>Learn more<span className="sr-only"> about {service.title}</span></Link>
                  <Link href={`/contact?service=${service.slug}`}>Enquire<span className="sr-only"> about {service.title}</span></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
