"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { mainNavItems, primaryCta } from "@/content/navigation";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { motionTokens } from "@/lib/motion";
import { Logo } from "@/components/brand/logo";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();
  const prevPathname = React.useRef(pathname);

  // Close menu on route change
  useEffect(() => {
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      onClose();
    }
  }, [pathname, onClose]);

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
          className="fixed inset-0 z-50 lg:hidden bg-slate-950/60 backdrop-blur-sm"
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
            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white p-6 shadow-2xl flex flex-col justify-between overflow-y-auto border-l border-slate-200"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
          >
            <div>
              {/* Header Bar inside Mobile Drawer */}
              <div className="flex items-center justify-between pb-5 border-b border-border">
                <div onClick={onClose}>
                  <Logo href="/" size="sm" />
                </div>
                <button
                  onClick={onClose}
                  className="p-2 text-secondary-text hover:text-primary-text hover:bg-slate-100 rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-primary-blue"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="mt-6 flex flex-col gap-1.5" aria-label="Mobile Navigation Links">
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
                      className={`flex items-center justify-between px-4 py-3 text-base font-medium rounded-xl transition-all duration-200 ${
                        isActive
                          ? "bg-blue-50 text-primary-blue font-semibold"
                          : "text-slate-800 hover:bg-slate-50"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isActive
                            ? "text-primary-blue translate-x-1"
                            : "text-slate-400"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Contact & Action */}
            <div className="pt-6 border-t border-border mt-8 flex flex-col gap-4">
              <Button
                href={primaryCta.href}
                variant="primary"
                size="lg"
                className="w-full justify-center shadow-card"
                onClick={onClose}
              >
                {primaryCta.label}
              </Button>
              <div className="text-xs text-secondary-text space-y-2 pt-2">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-primary-blue" />
                  <span>{siteConfig.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-primary-blue" />
                  <span>{siteConfig.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-primary-blue" />
                  <span>{siteConfig.address.city}, {siteConfig.address.country}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
