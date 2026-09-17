"use client";

import Image from "next/image";
import { NavLink } from "@/components/ui/nav-link";

export function Logo({ inverse = false, className = "", onNavigate }: { inverse?: boolean; className?: string; onNavigate?: () => void }) {
  return (
    <NavLink href="/" className={`brand-logo ${className}`} aria-label="Hantalyze home" onNavigate={onNavigate}>
      <Image
        src={inverse ? "/brand/logo-dark.png" : "/brand/logo-light.png"}
        alt="Hantalyze — Software and Digital Solutions Studio"
        width={1973}
        height={538}
        priority
        sizes="180px"
      />
    </NavLink>
  );
}
