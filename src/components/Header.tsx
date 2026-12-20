"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { DOMAINS } from "@/lib/domains";
import { SERVICES } from "@/lib/services";
import Logo from "./Logo";

type Menu = "services" | "courses" | null;

const links = [
  { href: "/education", label: "Education" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/faqs", label: "FAQs" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<Menu>(null);

  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);

  const dropdown = (id: Exclude<Menu, null>, label: string, allHref: string, allLabel: string, items: { href: string; label: string }[]) => (
    <div
      className="dropdown"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenu((m) => (m === id ? null : m));
      }}
    >
      <button type="button" aria-expanded={menu === id} aria-controls={`${id}-menu`} onClick={() => setMenu(menu === id ? null : id)}>
        {label} <span aria-hidden="true">▾</span>
      </button>
      <div id={`${id}-menu`} className="dropdown-panel" hidden={menu !== id}>
        <Link href={allHref} className="dropdown-all" onClick={() => setMenu(null)}>{allLabel}</Link>
        {items.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setMenu(null)}>{item.label}</Link>
        ))}
      </div>
    </div>
  );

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
          {dropdown("services", "Services", "/services", "All services", SERVICES.map((s) => ({ href: `/services/${s.slug}`, label: s.title })))}
          <Link href="/education" aria-current={current("/education")}>Education</Link>
          {dropdown("courses", "Courses", "/courses", "All courses", DOMAINS.map((d) => ({ href: `/domains/${d.slug}`, label: d.name })))}
          {links.slice(1).map((link) => (
            <Link key={link.href} href={link.href} aria-current={current(link.href)}>{link.label}</Link>
          ))}
          <Link href="/contact" className="button button-small">Enquire Now</Link>
        </nav>
      </div>
    </header>
  );
}
