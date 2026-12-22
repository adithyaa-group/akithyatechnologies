import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import Photo from "@/components/Photo";
import { servicePhoto } from "@/lib/photos";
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
    </>
  );
}
