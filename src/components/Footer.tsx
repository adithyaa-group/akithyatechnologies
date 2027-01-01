import Link from "next/link";
import { site } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p>{site.brandLine}</p>
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
          <Link href="/services">All services</Link>
          <Link href="/services/website-development">Website development</Link>
          <Link href="/services/web-application-development">Web applications</Link>
          <Link href="/services/custom-software-solutions">Custom software</Link>
          <Link href="/projects">Projects</Link>
        </nav>
        <nav aria-label="Learn">
          <h2>Learn</h2>
          <Link href="/education">Education and careers</Link>
          <Link href="/courses">All courses</Link>
          <Link href="/courses?type=flagship">365-day programs</Link>
          <Link href="/courses?type=short">Short courses</Link>
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <Link href="/about">About</Link>
          <Link href="/about#faqs">FAQs</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
        <div>
          <h2>Contact</h2>
          <Link href="/about#enquire">Send an enquiry</Link>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          {site.phone && <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>}
          {site.whatsapp && (
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          )}
          {site.address && <p>{site.address}</p>}
          {site.social.map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
          ))}
        </div>
      </div>
      <div className="container footer-note">© {new Date().getFullYear()} {site.name}</div>
    </footer>
  );
}
