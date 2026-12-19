"use client";

import React from "react";
import type { ClientTestimonialItem, MilestoneStat } from "@/types/site";
import { useSite } from "../SiteContext";
import FallbackImage from "../FallbackImage";

interface TestimonialsPageViewProps {
  eyebrow: string;
  heading: string;
  subtitle: string;
  stats: MilestoneStat[];
  items: ClientTestimonialItem[];
  ctaHeading: string;
  ctaSubtitle: string;
  ctaLabel: string;
}

export default function TestimonialsPageView({
  eyebrow,
  heading,
  subtitle,
  stats,
  items,
  ctaHeading,
  ctaSubtitle,
  ctaLabel,
}: TestimonialsPageViewProps) {
  const { openBookingModal } = useSite();

  return (
    <section className="page-view">
      {/* 1. Editorial Header on #FFFFFF */}
      <div className="bg-white pt-20 lg:pt-28 pb-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <div className="text-xs sm:text-sm font-medium uppercase tracking-wider text-goldAntique mb-3">
              {eyebrow}
            </div>
            <h1 className="text-3xl sm:text-5xl font-medium text-ink leading-tight mb-4">
              {heading}
            </h1>
            <p className="measure-prose text-base sm:text-lg text-slateMuted leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="mt-12 pt-10 border-t border-hairline grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
            {stats.map((stat) => (
              <div key={stat.value}>
                <div className="font-serif-editorial text-2xl sm:text-3xl font-medium text-slateRoyal">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-slateMuted mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Full Client Testimonials with Portraits on #F7F5F0 */}
      <div className="bg-ivory py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
          {items.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-[6px] border border-hairline p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              <div className="lg:col-span-4 flex flex-row lg:flex-col items-center lg:items-start gap-5">
                {item.image ? (
                  <div className="relative w-24 sm:w-28 lg:w-full lg:max-w-[260px] aspect-[4/5] rounded-[6px] overflow-hidden bg-ivory border border-hairline shrink-0">
                    <FallbackImage
                      src={item.image.src}
                      fallbackSrc={item.image.fallbackSrc}
                      alt={item.image.alt}
                      objectPosition={item.image.objectPosition ?? "50% 15%"}
                      sizes="(max-width: 1024px) 112px, 260px"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-24 sm:w-28 lg:w-full lg:max-w-[260px] aspect-[4/5] rounded-[6px] bg-slateRoyal text-white flex flex-col items-center justify-center p-6 text-center shrink-0">
                    <span className="font-serif-editorial text-3xl sm:text-4xl font-medium text-goldAntique">
                      {item.initials}
                    </span>
                    <span className="text-xs uppercase tracking-widest text-white/75 mt-2">
                      {item.tenure}
                    </span>
                  </div>
                )}

                <div className="space-y-1">
                  <div className="text-xs font-medium uppercase tracking-wider text-goldAntique">
                    {item.tenure}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-medium text-ink leading-snug">
                    {item.name}
                  </h2>
                  <p className="text-sm text-slateMuted">{item.role}</p>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-5">
                {item.title && (
                  <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slateRoyal">
                    {item.title}
                  </div>
                )}

                <blockquote className="font-serif-editorial italic text-lg sm:text-xl text-ink leading-relaxed border-l-2 border-goldAntique pl-5">
                  {item.quote}
                </blockquote>

                <div className="measure-prose space-y-4 text-sm sm:text-base text-slateMuted leading-relaxed pt-1">
                  {item.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 3. Advisory / Inquiry CTA on #FFFFFF */}
      <div className="bg-white py-20 lg:py-24">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center space-y-5">
          <h2 className="text-2xl sm:text-4xl font-medium text-ink">
            {ctaHeading}
          </h2>
          <p className="text-base text-slateMuted leading-relaxed">
            {ctaSubtitle}
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => openBookingModal("Independent Financial Advisory Inquiry")}
              className="px-6 py-3.5 rounded-[6px] bg-slateRoyal hover:bg-slateRoyalDark text-white text-sm sm:text-base font-medium transition cursor-pointer"
            >
              {ctaLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
