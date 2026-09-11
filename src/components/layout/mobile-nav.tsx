"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import { mainNavItems, primaryCta } from "@/content/navigation";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { motionTokens } from "@/lib/motion";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();

  // Close menu on route change
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Handle escape key & scroll locking
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: motionTokens.duration.fast }}
          className="fixed inset-0 z-50 lg:hidden bg-slate-900/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              duration: motionTokens.duration.normal,
              ease: motionTokens.ease,
            }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white p-6 shadow-2xl flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
          >
            <div>
              {/* Header Bar inside Mobile Drawer */}
              <div className="flex items-center justify-between pb-6 border-b border-border">
                <Link
                  href="/"
                  className="flex items-center gap-2"
                  onClick={onClose}
                >
                  <div className="w-8 h-8 rounded-lg bg-primary-blue flex items-center justify-center text-white font-bold text-lg">
                    H
                  </div>
                  <span className="font-bold text-xl tracking-tight text-primary-text">
                    {siteConfig.name}
                  </span>
                </Link>
                <button
                  onClick={onClose}
                  className="p-2 text-secondary-text hover:text-primary-text hover:bg-slate-100 rounded-lg transition-colors"
                  aria-label="Close navigation menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="mt-8 flex flex-col gap-2">
                {mainNavItems.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center justify-between px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${
                        isActive
                          ? "bg-blue-50 text-primary-blue font-semibold"
                          : "text-primary-text hover:bg-slate-50"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isActive
                            ? "text-primary-blue translate-x-1"
                            : "text-muted-text"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Contact & Action */}
            <div className="pt-8 border-t border-border mt-8 flex flex-col gap-4">
              <Button href={primaryCta.href} variant="primary" size="lg" className="w-full">
                {primaryCta.label}
              </Button>
              <div className="text-xs text-muted-text space-y-1 text-center">
                <p>{siteConfig.email}</p>
                <p>{siteConfig.phone}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
