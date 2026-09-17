"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { NavLink } from "@/components/ui/nav-link";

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
  const lightPages = ["/", "/about", "/services", "/privacy", "/terms"];
  const darkHero = !lightPages.includes(pathname);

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

  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "menu-open" : ""} ${darkHero && !scrolled ? "on-dark" : ""}`}>
      <div className="site-wrap header-inner">
        <Logo inverse={open || (darkHero && !scrolled)} onNavigate={closeMenu} />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <NavLink href="/contact" className="header-cta">
          Start a Project <ArrowUpRight size={16} aria-hidden="true" />
        </NavLink>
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
            <NavLink href={link.href} key={link.href} tabIndex={open ? 0 : -1} onNavigate={closeMenu}>
              <span>0{index + 1}</span>{link.label}
            </NavLink>
          ))}
          <NavLink href="/contact" className="mobile-project-link" tabIndex={open ? 0 : -1} onNavigate={closeMenu}>
            Start a Project <ArrowUpRight />
          </NavLink>
        </div>
      </div>
    </header>
  );
}
