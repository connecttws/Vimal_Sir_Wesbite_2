import React from "react";
import Link from "next/link";
import type { PillarItem } from "@/types/site";
import FallbackImage from "../FallbackImage";

interface CorePillarsSectionProps {
  heading: string;
  subtitle: string;
  pillars: PillarItem[];
}

export default function CorePillarsSection({
  heading,
  subtitle,
  pillars,
}: CorePillarsSectionProps) {
  return (
    <div className="bg-ivory py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <h2 className="text-2xl sm:text-4xl font-medium text-ink mb-3">
            {heading}
          </h2>
          <p className="measure-prose text-base sm:text-lg text-slateMuted leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="space-y-4">
              <div className="relative aspect-[4/3] rounded-[6px] overflow-hidden bg-white">
                <FallbackImage
                  src={pillar.image.src}
                  fallbackSrc={pillar.image.fallbackSrc}
                  alt={pillar.image.alt}
                  objectPosition={pillar.image.objectPosition}
                  sizes="(max-width: 768px) 92vw, 360px"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-medium text-ink">{pillar.title}</h3>
              <p className="text-sm sm:text-base text-slateMuted leading-relaxed">
                {pillar.description}
              </p>
              <div>
                <Link
                  href={pillar.href}
                  className="text-sm sm:text-base font-medium text-goldAntique hover:text-goldAntiqueDark transition"
                >
                  {pillar.ctaLabel} &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
