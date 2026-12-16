"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteContent } from "@/lib/content";
import { useSite } from "./SiteContext";

export default function Header() {
  const pathname = usePathname();
  const { openBookingModal } = useSite();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="text-left cursor-pointer group"
        >
          <span className="font-serif-editorial font-semibold text-xl sm:text-2xl tracking-tight text-ink group-hover:text-slateRoyal transition">
            {siteContent.site.brandName}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          {siteContent.site.navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                className={
                  active
                    ? "text-slateRoyal font-semibold border-b-2 border-goldAntique py-1.5 transition"
                    : "text-slateMuted hover:text-ink py-1.5 border-b-2 border-transparent transition"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openBookingModal("Keynote Speaking Inquiry")}
            className="px-5 py-2.5 rounded-[6px] bg-slateRoyal hover:bg-slateRoyalDark text-white text-sm font-medium transition cursor-pointer"
          >
            {siteContent.site.headerCta}
          </button>

          <button
            type="button"
            aria-label="Open Navigation Menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-[6px] text-ink hover:bg-ivory transition cursor-pointer"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-hairline px-5 sm:px-8 py-4 space-y-1">
          {siteContent.site.navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block w-full text-left py-2.5 text-sm ${
                  active
                    ? "font-semibold text-slateRoyal"
                    : "font-medium text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
