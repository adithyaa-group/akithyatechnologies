import type { Metadata } from "next";
import Link from "next/link";
import ConsentReset from "@/components/ConsentReset";
import PageHead from "@/components/PageHead";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How Akithya Technologies handles the details you send through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHead title="Privacy notice" crumbs={[{ label: "Privacy" }]} />
      <section className="section">
        <div className="container prose">
          {!site.legalApproved && <p className="notice">Draft: this notice is awaiting legal approval.</p>}
          <h2>What we collect</h2>
          <p>When you send an enquiry we collect your name, email address, phone number, the topic of your enquiry, your message, and optionally your organisation, a subject and the service or course you are interested in. We also record which page you sent the enquiry from and the time you gave consent.</p>
          <h2>Why we collect it</h2>
          <p>We use these details only to answer your enquiry and follow up about the training you asked about.</p>
          <h2>Who processes it</h2>
          <p>Your enquiry is sent from your browser to Web3Forms, a form delivery service that emails it to our team. Our website host serves this site.</p>
          {site.gaId && (
            <>
              <h2>Analytics</h2>
              <p>We use Google Analytics only if you allow it. We do not send the contents of your enquiry to analytics.</p>
              <p><ConsentReset /></p>
            </>
          )}
          <h2>Retention, access and deletion</h2>
          <p>You can ask for a copy of your details, a correction or deletion at any time {site.email ? <>by writing to <a href={`mailto:${site.email}`}>{site.email}</a></> : <>through our <Link href="/contact">contact form</Link></>}.</p>
        </div>
      </section>
    </>
  );
}
