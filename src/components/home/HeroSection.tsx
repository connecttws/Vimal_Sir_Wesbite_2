"use client";

import React from "react";
import Link from "next/link";
import type { ImageAsset, SocialLink } from "@/types/site";
import { useSite } from "../SiteContext";
import FallbackImage from "../FallbackImage";

interface HeroSectionProps {
  headline: string;
  bioPrefix: string;
  bioEmphasis: string;
  bioSuffix: string;
  primaryCta: string;
  secondaryCta: string;
  portrait: ImageAsset;
  socials: {
    instagram: SocialLink;
    youtube: SocialLink;
  };
}

export default function HeroSection({
  headline,
  bioPrefix,
  bioEmphasis,
  bioSuffix,
  primaryCta,
  secondaryCta,
  portrait,
  socials,
}: HeroSectionProps) {
  const { openBookingModal } = useSite();

  return (
    <div className="bg-white py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-medium text-ink leading-[1.13] tracking-tight">
              {headline}
            </h1>
            <p className="measure-prose text-base sm:text-lg text-slateMuted leading-relaxed">
              {bioPrefix}
              <em>{bioEmphasis}</em>
              {bioSuffix}
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-1">
              <button
                type="button"
                onClick={() => openBookingModal("Keynote Speaking Inquiry")}
                className="px-6 py-3.5 rounded-[6px] bg-slateRoyal hover:bg-slateRoyalDark text-white text-sm sm:text-base font-medium transition cursor-pointer"
              >
                {primaryCta}
              </button>
              <Link
                href="/books"
                className="text-sm sm:text-base font-medium text-goldAntique hover:text-goldAntiqueDark transition"
              >
                {secondaryCta} &rarr;
              </Link>
            </div>

            <div className="pt-4 border-t border-hairline flex flex-wrap items-center gap-6 text-sm">
              <a
                href={socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-ink hover:text-goldAntique transition"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                <span>{socials.instagram.label}</span>
              </a>

              <a
                href={socials.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-ink hover:text-goldAntique transition"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
                <span>{socials.youtube.label}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] rounded-[6px] overflow-hidden bg-ivory max-w-md mx-auto lg:ml-auto">
              <FallbackImage
                src={portrait.src}
                fallbackSrc={portrait.fallbackSrc}
                alt={portrait.alt}
                objectPosition={portrait.objectPosition ?? "50% 15%"}
                sizes="(max-width: 1024px) 92vw, 448px"
                priority
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
