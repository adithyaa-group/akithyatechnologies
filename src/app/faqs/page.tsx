import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers about course durations, catalogue labels, enquiries, prerequisites and delivery at Akithya Technologies.",
  alternates: { canonical: "/faqs" },
};

const faqs = [
  ["How many courses do you offer?", "57 in total: 8 flagship programs and 49 short courses."],
  ["How long are the courses?", "Flagship programs are listed as 365 days. Short courses are listed as 30 or 45 days."],
  ["What do “Fixed” and “Optional” mean?", "They are labels from our course catalogue. In AI & ML, 6 short courses are fixed core courses and 8 are optional specialization electives. All 9 Freelancing & Digital Skills courses are fixed. Ask us how they apply to your plan."],
  ["How do I enrol?", "Start by sending an enquiry with the course you are interested in. Our team will contact you about the next steps."],
  ["Are there prerequisites?", "Each course page lists them where available. Include your background in your enquiry so we can advise you."],
  ["How are courses delivered?", "Please enquire for the current delivery mode and batch dates."],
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
