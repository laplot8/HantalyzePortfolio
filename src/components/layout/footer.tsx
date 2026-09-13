import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/logo";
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
          <Link href="/work">Work</Link>
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-col">
          <span className="footer-label">Connect</span>
          <a href={siteConfig.social.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
          <a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
          <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight /></a>
          <a href={siteConfig.social.x} target="_blank" rel="noreferrer">X <ArrowUpRight /></a>
        </div>
        <div className="footer-contact">
          <span className="footer-label">New business</span>
          <a className="footer-email" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight /></a>
        </div>
      </div>
      <div className="site-wrap footer-bottom">
        <span>© {new Date().getFullYear()} Hantalyze</span>
        <span>{siteConfig.location}</span>
        <span><Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span>
      </div>
    </footer>
  );
}
