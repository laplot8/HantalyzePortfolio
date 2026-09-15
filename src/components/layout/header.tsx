"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";

const baseLinks = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const darkHero = pathname === "/work" || pathname === "/contact" || pathname.startsWith("/work/");

  const isHome = pathname === "/";
  const navLinks = isHome ? baseLinks : [{ href: "/", label: "Home" }, ...baseLinks];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "menu-open" : ""} ${darkHero && !scrolled ? "on-dark" : ""}`}>
      <div className="site-wrap header-inner">
        <Logo inverse={open || (darkHero && !scrolled)} />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={pathname === link.href ? "active" : ""}>
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="header-cta">
          Start a Project <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <button
          className="menu-button"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <div id="mobile-navigation" className={`mobile-drawer ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="mobile-drawer-glow" />
        <div className="site-wrap mobile-drawer-inner">
          <div className="mobile-menu-label">Navigate / Hantalyze</div>
          {navLinks.map((link, index) => (
            <Link href={link.href} key={link.href} tabIndex={open ? 0 : -1}>
              <span>0{index + 1}</span>{link.label}
            </Link>
          ))}
          <Link href="/contact" className="mobile-project-link" tabIndex={open ? 0 : -1}>
            Start a Project <ArrowUpRight />
          </Link>
        </div>
      </div>
    </header>
  );
}
