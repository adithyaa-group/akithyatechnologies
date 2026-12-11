import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers about course durations, catalogue labels, enquiries, prerequisites and fees at Akithya Technologies.",
  alternates: { canonical: "/faqs" },
};

const faqs = [
  ["How long are the courses?", "Flagship programs are listed as 365 days. Short courses are listed as 30 or 45 days."],
  ["What do “Fixed” and “Optional” mean?", "They are labels used in our course catalogue. Ask us how they apply to the course you are considering."],
  ["How do I enrol?", "Start by sending an enquiry with the course you are interested in. Our team will contact you about the next steps."],
  ["Are there prerequisites?", "These depend on the course. Include your background in your enquiry so we can advise you."],
  ["How are courses delivered, and what are the fees?", "Please enquire for the current delivery mode, batch dates and fees."],
];

export default function FaqPage() {
  return (
    <>
      <PageHead title="Frequently asked questions" crumbs={[{ label: "FAQs" }]} />
      <section className="section">
        <div className="container prose">
          {faqs.map(([question, answer]) => (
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
