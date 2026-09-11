import React from "react";
import Link from "next/link";
import { constructMetadata } from "@/lib/metadata";
import { ArrowUpRight, Home, Compass, FolderKanban, Mail } from "lucide-react";

export const metadata = constructMetadata({
  title: "404 — Page Not Found",
  description: "The page you are looking for does not exist or has been moved.",
  noIndex: true,
});

export default function NotFound() {
  return (
    <section className="wrap section-space min-h-[75vh] flex flex-col justify-center">
      <div className="max-w-2xl space-y-6">
        <span className="eyebrow">404 / Page Not Found</span>

        <h1 className="display text-primary-text">
          Lost in the <br />
          <span className="serif">architecture.</span>
        </h1>

        <p className="text-lg text-secondary-text leading-relaxed max-w-lg">
          The requested route doesn&apos;t exist or may have been relocated. Let&apos;s get you back on track.
        </p>

        <div className="pt-4 flex flex-wrap items-center gap-4">
          <Link href="/" className="studio-button">
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>

          <Link href="/work" className="text-link">
            Explore Work <ArrowUpRight size={18} />
          </Link>

          <Link href="/services" className="text-link">
            Services <ArrowUpRight size={18} />
          </Link>

          <Link href="/contact" className="text-link">
            Contact <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
