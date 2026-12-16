"use client";

import React, { useEffect, useState } from "react";
import type { ImageTestimonialItem } from "@/types/site";
import FallbackImage from "../FallbackImage";

interface ImageTestimonialsSectionProps {
  heading: string;
  subtitle: string;
  items: ImageTestimonialItem[];
}

export default function ImageTestimonialsSection({
  heading,
  subtitle,
  items,
}: ImageTestimonialsSectionProps) {
  const [selectedItem, setSelectedItem] =
    useState<ImageTestimonialItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedItem]);

  return (
    <div className="bg-white py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="text-2xl sm:text-4xl font-medium text-ink mb-3">
            {heading}
          </h2>
          <p className="measure-prose text-base text-slateMuted leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <button
              key={`${item.name}-${item.tag}`}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group text-left rounded-[6px] border border-hairline bg-ivory/40 hover:bg-ivory hover:border-goldAntique/60 transition overflow-hidden flex flex-col cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory">
                <FallbackImage
                  src={item.src}
                  fallbackSrc={item.fallbackSrc}
                  alt={item.alt}
                  objectPosition={item.objectPosition}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 270px"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-300"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[4px] bg-white/95 text-[11px] font-medium text-slateRoyal border border-hairline">
                  {item.tag}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <p className="font-serif-editorial text-sm sm:text-base text-ink leading-relaxed">
                  {item.caption}
                </p>

                <div className="pt-3 border-t border-hairline">
                  <div className="text-sm font-semibold text-ink">
                    {item.name}
                  </div>
                  <div className="text-xs text-slateMuted mt-0.5">
                    {item.role}
                  </div>
                </div>
              </div>
            </button>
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
          <div className="bg-white rounded-[6px] max-w-2xl w-full p-6 sm:p-8 relative my-8">
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close"
              className="absolute top-5 right-5 text-slateMuted hover:text-ink cursor-pointer"
            >
              ✕
            </button>

            <div className="text-xs font-medium text-goldAntique mb-2">
              {selectedItem.tag}
            </div>
            <div className="rounded-[6px] overflow-hidden bg-ivory border border-hairline mb-5 max-h-[65vh] flex items-center justify-center">
              <FallbackImage
                src={selectedItem.src}
                fallbackSrc={selectedItem.fallbackSrc}
                alt={selectedItem.alt}
                fill={false}
                width={1200}
                height={900}
                sizes="(max-width: 768px) 92vw, 640px"
                className="w-full max-h-[65vh] object-contain"
              />
            </div>

            <p className="font-serif-editorial text-base sm:text-lg text-ink leading-relaxed mb-4">
              {selectedItem.caption}
            </p>
            <div className="pt-3 border-t border-hairline flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-ink">
                  {selectedItem.name}
                </div>
                <div className="text-xs text-slateMuted">
                  {selectedItem.role}
                </div>
              </div>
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
