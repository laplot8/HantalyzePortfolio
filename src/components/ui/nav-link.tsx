"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { ComponentProps } from "react";
import { handleNavigation, normalizeRoute } from "@/lib/navigation";

interface NavLinkProps extends ComponentProps<typeof Link> {
  activeClassName?: string;
  onNavigate?: () => void;
  children: React.ReactNode;
}

export function NavLink({
  href,
  className = "",
  activeClassName = "active",
  onNavigate,
  onClick,
  children,
  ...props
}: NavLinkProps) {
  const pathname = usePathname();
  const targetHref = typeof href === "string" ? href : href.pathname || "/";
  const isActive = normalizeRoute(pathname) === normalizeRoute(targetHref);

  const combinedClassName = `${className} ${isActive ? activeClassName : ""}`.trim();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    handleNavigation(e, targetHref, pathname, onNavigate);
    if (onClick) {
      onClick(e);
    }
  };

  return (
    <Link href={href} className={combinedClassName} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
