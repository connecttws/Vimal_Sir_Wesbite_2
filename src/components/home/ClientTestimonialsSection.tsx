"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { ClientTestimonialItem } from "@/types/site";
import FallbackImage from "../FallbackImage";

interface ClientTestimonialsSectionProps {
  heading: string;
  subtitle: string;
  ctaLabel?: string;
  ctaHref?: string;
  items: ClientTestimonialItem[];
}

export default function ClientTestimonialsSection({
  heading,
  subtitle,
  ctaLabel,
  ctaHref = "/testimonials",
  items,
}: ClientTestimonialsSectionProps) {
  const [selectedItem, setSelectedItem] =
    useState<ClientTestimonialItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedItem]);

  return (
    <div className="bg-ivory py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-4xl font-medium text-ink mb-3">
              {heading}
            </h2>
            <p className="measure-prose text-base text-slateMuted leading-relaxed">
              {subtitle}
            </p>
          </div>

          {ctaLabel && (
            <Link
              href={ctaHref}
              className="text-sm sm:text-base font-medium text-goldAntique hover:text-goldAntiqueDark transition shrink-0"
            >
              {ctaLabel} &rarr;
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {items.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-[6px] border border-hairline p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-goldAntique/60 transition"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  {item.image ? (
                    <div className="relative w-16 h-16 rounded-full overflow-hidden bg-ivory border border-hairline shrink-0">
                      <FallbackImage
                        src={item.image.src}
                        fallbackSrc={item.image.fallbackSrc}
                        alt={item.image.alt}
                        objectPosition={item.image.objectPosition ?? "50% 15%"}
                        sizes="64px"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-slateRoyal text-white flex items-center justify-center font-serif-editorial text-lg font-medium shrink-0">
                      {item.initials}
                    </div>
                  )}

                  <div className="min-w-0">
                    <span className="inline-block text-[11px] font-medium uppercase tracking-wider text-goldAntique mb-1">
                      {item.tenure}
                    </span>
                    <h3 className="text-lg font-medium text-ink leading-snug truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slateMuted leading-snug">
                      {item.role}
                    </p>
                  </div>
                </div>

                {item.title && (
                  <div className="text-xs font-semibold uppercase tracking-wide text-slateRoyal pt-1">
                    {item.title}
                  </div>
                )}

                <p className="font-serif-editorial text-base text-ink/90 leading-relaxed">
                  {item.quote}
                </p>
              </div>

              <div className="pt-4 border-t border-hairline flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="text-sm font-medium text-slateRoyal hover:text-goldAntique transition cursor-pointer"
                >
                  Read full reflection &rarr;
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-ink/60 flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedItem(null);
          }}
        >
          <div className="bg-white rounded-[6px] max-w-2xl w-full p-6 sm:p-10 relative my-8">
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close"
              className="absolute top-5 right-5 text-slateMuted hover:text-ink cursor-pointer"
            >
              ✕
            </button>

            <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 mb-6 border-b border-hairline">
              {selectedItem.image ? (
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-[6px] overflow-hidden bg-ivory border border-hairline shrink-0">
                  <FallbackImage
                    src={selectedItem.image.src}
                    fallbackSrc={selectedItem.image.fallbackSrc}
                    alt={selectedItem.image.alt}
                    objectPosition={
                      selectedItem.image.objectPosition ?? "50% 15%"
                    }
                    sizes="112px"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-[6px] bg-slateRoyal text-white flex items-center justify-center font-serif-editorial text-2xl font-medium shrink-0">
                  {selectedItem.initials}
                </div>
              )}

              <div>
                <div className="text-xs font-medium uppercase tracking-wider text-goldAntique mb-1">
                  {selectedItem.tenure}
                </div>
                <h3 className="text-2xl font-medium text-ink">
                  {selectedItem.name}
                </h3>
                <p className="text-sm text-slateMuted mt-0.5">
                  {selectedItem.role}
                </p>
                {selectedItem.title && (
                  <p className="text-xs font-semibold text-slateRoyal mt-2">
                    {selectedItem.title}
                  </p>
                )}
              </div>
            </div>

            <div className="measure-prose space-y-4 font-serif-editorial text-base sm:text-lg text-ink/90 leading-[1.8]">
              {selectedItem.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-5 border-t border-hairline flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="text-sm font-medium text-slateRoyal hover:underline cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
