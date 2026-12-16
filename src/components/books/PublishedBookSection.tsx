"use client";

import React from "react";
import type { SiteContent } from "@/types/site";
import { useSite } from "../SiteContext";
import FallbackImage from "../FallbackImage";

interface PublishedBookSectionProps {
  book: SiteContent["books"]["publishedBook"];
}

export default function PublishedBookSection({
  book,
}: PublishedBookSectionProps) {
  const { openBookingModal } = useSite();

  return (
    <div className="bg-ivory py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Editorial Book Presentation */}
          <div className="lg:col-span-5">
            {book.image ? (
              <div className="relative aspect-[4/5] rounded-[6px] overflow-hidden bg-white max-w-md border border-hairline">
                <FallbackImage
                  src={book.image.src}
                  fallbackSrc={book.image.fallbackSrc}
                  alt={book.image.alt}
                  objectPosition={book.image.objectPosition}
                  sizes="(max-width: 1024px) 92vw, 448px"
                  priority
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="aspect-[4/5] rounded-[6px] overflow-hidden bg-slateRoyal max-w-md flex flex-col justify-between p-8 sm:p-10 text-white">
              <div className="space-y-2 border-b border-white/15 pb-5">
                <div className="text-xs tracking-widest uppercase text-goldAntique">
                  {book.cover.eyebrow}
                </div>
                <div className="font-serif-editorial text-lg text-white/90">
                  {book.cover.topSubtitle}
                </div>
              </div>

              <div className="my-auto py-6 space-y-3">
                <div className="font-serif-editorial text-5xl sm:text-6xl font-semibold text-goldAntique">
                  {book.cover.number}
                </div>
                <div className="font-serif-editorial text-2xl sm:text-3xl font-medium leading-snug text-white">
                  {book.cover.mainTitle}
                </div>
                <p className="text-xs tracking-wider uppercase text-white/75 pt-2">
                  {book.cover.tagline}
                </p>
              </div>

              <div className="pt-4 border-t border-white/15 flex items-center justify-between text-xs text-white/80">
                <span className="font-serif-editorial tracking-widest uppercase">
                  {book.cover.author}
                </span>
                <span>{book.cover.edition}</span>
              </div>
            </div>
            )}
          </div>

          {/* Right: Full Book Description & 6 Key Highlights */}
          <div className="lg:col-span-7 space-y-5">
            <div className="text-sm font-medium text-goldAntique">
              {book.badge}
            </div>
            <h2 className="text-3xl sm:text-4xl font-medium text-ink leading-snug">
              {book.title}
            </h2>
            <p className="font-serif-editorial italic text-lg text-ink/90">
              {book.subtitle}
            </p>
            <p className="measure-prose text-base text-slateMuted leading-relaxed">
              {book.description}
            </p>

            <div className="pt-2 space-y-2.5 text-sm sm:text-base">
              <div className="font-semibold text-ink">
                {book.highlightsTitle}
              </div>
              <ul className="list-disc pl-5 space-y-2 text-slateMuted">
                {book.highlights.map((item) => (
                  <li key={item.label}>
                    <strong className="text-ink font-medium">
                      {item.label}
                    </strong>{" "}
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>

            <blockquote className="pt-4 border-t border-hairline font-serif-editorial italic text-base text-ink">
              {book.quote}
            </blockquote>

            <div className="pt-3 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => openBookingModal(book.orderTopic)}
                className="px-6 py-3.5 rounded-[6px] bg-slateRoyal hover:bg-slateRoyalDark text-white text-sm sm:text-base font-medium transition cursor-pointer"
              >
                {book.orderCta}
              </button>
              <button
                type="button"
                onClick={() => openBookingModal(book.bulkOrderTopic)}
                className="text-sm sm:text-base font-medium text-goldAntique hover:text-goldAntiqueDark transition cursor-pointer"
              >
                {book.bulkOrderCta} &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
