import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Website Terms",
  description: "Terms for using the Akithya Technologies website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHead title="Website terms" crumbs={[{ label: "Terms" }]} />
      <section className="section">
        <div className="container prose">
          {!site.legalApproved && <p className="notice">Draft: these terms are awaiting legal approval.</p>}
          <h2>Information on this site</h2>
          <p>Course information is provided to help you explore our training. Details can change, so confirm them with us before making a decision.</p>
          <h2>Enquiries</h2>
          <p>Sending an enquiry does not create an enrolment, a contract or a payment obligation.</p>
          <h2>No guarantees</h2>
          <p>Nothing on this site promises admission, placement, certification or a particular outcome.</p>
          <h2>Content ownership</h2>
          <p>The text and design of this website belong to {site.name} unless stated otherwise.</p>
        </div>
      </section>
    </>
  );
}
