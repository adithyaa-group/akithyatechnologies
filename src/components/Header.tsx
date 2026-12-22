"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";

const links = [
  { href: "/education", label: "Education" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/faqs", label: "FAQs" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);

  return (
    <header className="header">
      <div className="container header-bar">
        <Link href="/" className="brand" aria-label="Akithya Technologies home">
          <Logo />
        </Link>
        <button className="nav-toggle" type="button" aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="primary-nav" className={open ? "nav is-open" : "nav"} aria-label="Primary">
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>Home</Link>
          <Link href="/services" aria-current={current("/services")}>Services</Link>
          <Link href="/education" aria-current={current("/education")}>Education</Link>
          <Link href="/courses" aria-current={current("/courses")}>Courses</Link>
          {links.slice(1).map((link) => (
            <Link key={link.href} href={link.href} aria-current={current(link.href)}>{link.label}</Link>
          ))}
          <Link href="/contact" className="button button-small">Enquire Now</Link>
        </nav>
      </div>
    </header>
  );
}
