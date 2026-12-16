"use client";

import React from "react";
import Link from "next/link";
import { siteContent } from "@/lib/content";
import { useSite } from "./SiteContext";

export default function Footer() {
  const { openBookingModal } = useSite();

  return (
    <footer className="bg-slateRoyal text-white text-sm">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-3">
            <div className="font-serif-editorial font-semibold text-2xl text-white">
              {siteContent.site.brandName}
            </div>
            <p className="text-white/75 leading-relaxed max-w-sm">
              Independent Financial Advisor with nearly 25 years of experience,
              Keynote Speaker, Author of <em>365+1 Gems of Great Financial Life</em>
              , and Creator of <em>Heartfelt Concepts</em>.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <div className="font-semibold text-white">Navigation</div>
            <ul className="space-y-2 text-white/75">
              {siteContent.site.navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="font-semibold text-white">Connect &amp; Follow</div>
            <div className="space-y-2 text-white/80">
              <div>
                <a
                  href={siteContent.site.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  {siteContent.site.socials.instagram.label} &rarr;
                </a>
              </div>
              <div>
                <a
                  href={siteContent.site.socials.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  {siteContent.site.socials.youtube.label} &rarr;
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={`mailto:${siteContent.site.email}`}
                  className="text-white hover:underline"
                >
                  {siteContent.site.email}
                </a>
              </div>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => openBookingModal("Keynote Speaking Inquiry")}
                className="px-4 py-2 rounded-[6px] bg-white text-slateRoyal hover:bg-ivory text-xs sm:text-sm font-medium transition cursor-pointer"
              >
                {siteContent.site.headerCta}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/65">
          <div>{siteContent.site.copyright}</div>
          <div>{siteContent.site.location}</div>
        </div>
      </div>
    </footer>
  );
}
