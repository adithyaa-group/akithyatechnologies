"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { DOMAINS } from "@/lib/domains";
import Logo from "./Logo";

const links = [
  { href: "/about", label: "About" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    setOpen(false);
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      setMenu(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const current = (href: string) => (pathname === href ? "page" : undefined);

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
          <Link href="/" aria-current={current("/")}>Home</Link>
          <div
            className="dropdown"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
            }}
          >
            <button type="button" aria-expanded={menu} aria-controls="course-menu" onClick={() => setMenu(!menu)}>
              Courses <span aria-hidden="true">▾</span>
            </button>
            <div id="course-menu" className="dropdown-panel" hidden={!menu}>
              <Link href="/courses" className="dropdown-all" onClick={() => setMenu(false)}>All courses</Link>
              {DOMAINS.map((domain) => (
                <Link key={domain.slug} href={`/domains/${domain.slug}`} onClick={() => setMenu(false)}>
                  {domain.name}
                </Link>
              ))}
            </div>
          </div>
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={current(link.href)}>
              {link.label}
            </Link>
          ))}
          <Link href="/contact" className="button button-small">Enquire Now</Link>
        </nav>
      </div>
    </header>
  );
}
