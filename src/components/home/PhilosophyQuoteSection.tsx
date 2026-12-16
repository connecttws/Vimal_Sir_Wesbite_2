import React from "react";

interface PhilosophyQuoteSectionProps {
  quote: string;
  author: string;
}

export default function PhilosophyQuoteSection({
  quote,
  author,
}: PhilosophyQuoteSectionProps) {
  return (
    <div className="bg-white py-20 lg:py-28">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <blockquote className="font-serif-editorial italic text-2xl sm:text-3xl lg:text-[34px] text-ink leading-relaxed font-normal">
          {quote}
        </blockquote>
        <div className="mt-5 text-sm font-medium text-goldAntique">
          {author}
        </div>
      </div>
    </div>
  );
}
