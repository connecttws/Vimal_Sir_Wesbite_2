import React from "react";
import type { GuidingPrinciple } from "@/types/site";

interface GuidingPrinciplesSectionProps {
  heading: string;
  items: GuidingPrinciple[];
}

export default function GuidingPrinciplesSection({
  heading,
  items,
}: GuidingPrinciplesSectionProps) {
  return (
    <div className="bg-white py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <h2 className="text-2xl sm:text-4xl font-medium text-ink mb-12">
          {heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 border-t border-hairline pt-10">
          {items.map((item) => (
            <div key={item.title} className="space-y-4">
              <h3 className="text-2xl font-medium text-ink">{item.title}</h3>
              <p className="measure-prose text-base text-slateMuted leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
