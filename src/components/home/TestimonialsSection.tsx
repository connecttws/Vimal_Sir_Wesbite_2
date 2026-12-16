import React from "react";
import type { TestimonialItem } from "@/types/site";

interface TestimonialsSectionProps {
  heading: string;
  subtitle: string;
  items: TestimonialItem[];
}

export default function TestimonialsSection({
  heading,
  subtitle,
  items,
}: TestimonialsSectionProps) {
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
              key={item.name}
              className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-baseline"
            >
              <div className="md:col-span-4">
                <div className="font-semibold text-base text-ink">
                  {item.name}
                </div>
                <div className="text-sm text-slateMuted mt-0.5">
                  {item.role}
                </div>
              </div>
              <div className="md:col-span-8">
                <p className="font-serif-editorial text-base sm:text-lg text-ink leading-relaxed">
                  {item.quote}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
