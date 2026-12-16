import React from "react";

interface BooksHeaderSectionProps {
  title: string;
  subtitle: string;
}

export default function BooksHeaderSection({
  title,
  subtitle,
}: BooksHeaderSectionProps) {
  return (
    <div className="bg-white pt-20 lg:pt-28 pb-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-5xl font-medium text-ink leading-tight mb-4">
            {title}
          </h1>
          <p className="measure-prose text-base sm:text-lg text-slateMuted leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
