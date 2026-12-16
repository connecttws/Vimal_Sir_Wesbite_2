import React from "react";
import type { TestimonialItem } from "@/types/site";

interface ReaderReflectionsSectionProps {
  heading: string;
  items: TestimonialItem[];
}

export default function ReaderReflectionsSection({
  heading,
  items,
}: ReaderReflectionsSectionProps) {
  return (
    <div className="bg-ivory py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <h2 className="text-2xl sm:text-3xl font-medium text-ink mb-10">
          {heading}
        </h2>

        <div className="divide-y divide-hairline border-y border-hairline">
          {items.map((item) => (
            <div
              key={item.name}
              className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-baseline"
            >
              <div className="md:col-span-4">
                <div className="font-semibold text-sm text-ink">
                  {item.name}
                </div>
                <div className="text-xs text-slateMuted mt-0.5">
                  {item.role}
                </div>
              </div>
              <div className="md:col-span-8">
                <p className="font-serif-editorial text-base text-ink leading-relaxed">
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
