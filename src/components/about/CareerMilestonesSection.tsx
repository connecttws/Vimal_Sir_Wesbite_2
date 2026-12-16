import React from "react";
import type { CareerMilestone } from "@/types/site";

interface CareerMilestonesSectionProps {
  heading: string;
  subtitle: string;
  items: CareerMilestone[];
}

export default function CareerMilestonesSection({
  heading,
  subtitle,
  items,
}: CareerMilestonesSectionProps) {
  return (
    <div className="bg-ivory py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="text-2xl sm:text-4xl font-medium text-ink mb-3">
            {heading}
          </h2>
          <p className="text-base text-slateMuted leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="divide-y divide-hairline border-y border-hairline">
          {items.map((item) => (
            <div
              key={item.title}
              className="py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
            >
              <div className="md:col-span-3 font-serif-editorial text-lg font-medium text-goldAntique">
                {item.period}
              </div>
              <div className="md:col-span-9 space-y-1.5">
                <h3 className="text-lg sm:text-xl font-medium text-ink">
                  {item.title}
                </h3>
                <p className="measure-prose text-sm sm:text-base text-slateMuted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
