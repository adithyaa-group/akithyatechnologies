import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import { FAQS } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers about our services, courses, enquiries, project mentorship and delivery at Akithya Technologies.",
  alternates: { canonical: "/faqs" },
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }} />
      <PageHead title="Frequently asked questions" crumbs={[{ label: "FAQs" }]} />
      <section className="section">
        <div className="container prose">
          {FAQS.map(({ question, answer }) => (
            <details key={question} className="faq">
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
          <p><Link href="/contact" className="button">Ask another question</Link></p>
        </div>
      </section>
    </>
  );
}
