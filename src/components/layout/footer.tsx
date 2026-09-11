import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/content/services";
import { mainNavItems } from "@/content/navigation";
import { Logo } from "@/components/brand/logo";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.213 5.567zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#080C18] text-slate-400 border-t border-white/[0.06]">
      {/* Main Footer Grid */}
      <div className="wrap py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">

          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Logo href="/" variant="dark" size="sm" />
            <p className="text-xs font-mono tracking-widest text-blue-400 uppercase">
              {siteConfig.tagline}
            </p>
            <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="pt-1 text-xs text-slate-500 font-mono flex items-center gap-2">
              <MapPin className="w-3 h-3 text-slate-600 flex-shrink-0" />
              <span>{siteConfig.location}</span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2 pt-1">
              {[
                { href: siteConfig.social.github, label: "GitHub", Icon: GithubIcon },
                { href: siteConfig.social.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
                { href: siteConfig.social.twitter, label: "Twitter / X", Icon: TwitterIcon },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Hantalyze ${label} Profile`}
                  className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/[0.05] border border-white/[0.07] text-slate-500 hover:text-white hover:bg-white/[0.09] hover:border-white/[0.14] transition-all duration-200"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-300 font-semibold">
              Solutions &amp; Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-500 hover:text-white transition-colors duration-150 flex items-center justify-between group"
                  >
                    <span>{service.title}</span>
                    <span className="text-slate-700 group-hover:text-blue-400 transition-colors text-[10px]">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-300 font-semibold">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {mainNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-500 hover:text-white transition-colors duration-150"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-300 font-semibold">
              Direct Inquiries
            </h3>
            <div className="space-y-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2.5 text-sm text-slate-500 hover:text-white transition-colors group"
              >
                <Mail className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                <span className="font-mono text-xs">{siteConfig.email}</span>
              </a>
              <a
                href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2.5 text-sm text-slate-500 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                <span className="font-mono text-xs">{siteConfig.phone}</span>
              </a>
              <a
                href="https://wa.me/923226018180"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-emerald-500 hover:text-emerald-400 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="font-mono text-xs font-medium">WhatsApp Direct Chat</span>
              </a>
            </div>

            {/* Response Time */}
            <div className="mt-4 pt-4 border-t border-white/[0.06]">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono text-slate-600">
                  Usually responds within 24h
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.05]">
        <div className="wrap py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-slate-700 tracking-wide">
          <p>
            © {currentYear} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-slate-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-400 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
