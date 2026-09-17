"use client";

import React from "react";

/**
 * Normalizes a route path for accurate comparison.
 * Strips query parameters, fragment identifiers (#), and trailing slashes.
 */
export function normalizeRoute(path: string): string {
  if (!path) return "/";
  const clean = path.split("?")[0].split("#")[0];
  if (!clean || clean === "/") return "/";
  const trimmed = clean.endsWith("/") ? clean.slice(0, -1) : clean;
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

/**
 * Global navigation click handler that reloads the page if already on the target route.
 */
export function handleNavigation(
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string,
  pathname: string,
  onNavigate?: () => void
): void {
  const currentClean = normalizeRoute(pathname);
  const targetClean = normalizeRoute(href);

  if (onNavigate) {
    onNavigate();
  }

  if (currentClean === targetClean) {
    e.preventDefault();
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      window.location.href = href;
    }
  }
}
