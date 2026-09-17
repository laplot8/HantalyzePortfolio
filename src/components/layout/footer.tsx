import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { NavLink } from "@/components/ui/nav-link";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-glow" />
      <div className="site-wrap footer-grid">
        <div className="footer-brand">
          <Logo inverse />
          <p>Software and digital systems for ambitious businesses — built from Gujranwala, delivered worldwide.</p>
          <div className="availability"><span /> Open to selected projects</div>
        </div>
        <div className="footer-col">
          <span className="footer-label">Navigate</span>
          <NavLink href="/work">Work</NavLink>
          <NavLink href="/services">Services</NavLink>
          <NavLink href="/about">About</NavLink>
          <NavLink href="/contact">Contact</NavLink>
        </div>
        <div className="footer-col">
          <span className="footer-label">Connect</span>
          <a href={siteConfig.social.facebook} target="_blank" rel="noreferrer" aria-label="Hantalyze on Facebook">Facebook <ArrowUpRight /></a>
          <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" aria-label="Hantalyze on Instagram">Instagram <ArrowUpRight /></a>
          <a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer" aria-label="Hantalyze on LinkedIn">LinkedIn <ArrowUpRight /></a>
          <a href={siteConfig.social.x} target="_blank" rel="noreferrer" aria-label="Hantalyze on X">X <ArrowUpRight /></a>
          <a href={siteConfig.social.github} target="_blank" rel="noreferrer" aria-label="Hantalyze on GitHub">GitHub <ArrowUpRight /></a>
        </div>
        <div className="footer-contact">
          <span className="footer-label">New business</span>
          <a className="footer-email" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight /></a>
        </div>
      </div>
      <div className="site-wrap footer-bottom">
        <span>© {new Date().getFullYear()} Hantalyze</span>
        <span>{siteConfig.location}</span>
        <span><NavLink href="/privacy">Privacy</NavLink> · <NavLink href="/terms">Terms</NavLink></span>
      </div>
    </footer>
  );
}
