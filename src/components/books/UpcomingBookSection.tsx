"use client";

import React, { useState } from "react";
import type { SiteContent } from "@/types/site";
import FallbackImage from "../FallbackImage";

interface UpcomingBookSectionProps {
  book: SiteContent["books"]["upcomingBook"];
}

export default function UpcomingBookSection({
  book,
}: UpcomingBookSectionProps) {
  const [email, setEmail] = useState("");
  const [confirmedEmail, setConfirmedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setConfirmedEmail(trimmed);
    setEmail("");
  };

  return (
    <div className="bg-white py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] rounded-[6px] overflow-hidden bg-ivory max-w-md">
              <FallbackImage
                src={book.image.src}
                fallbackSrc={book.image.fallbackSrc}
                alt={book.image.alt}
                objectPosition={book.image.objectPosition}
                sizes="(max-width: 1024px) 92vw, 448px"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="text-sm font-medium text-goldAntique">
              {book.badge}
            </div>
            <h2 className="text-3xl sm:text-4xl font-medium text-ink leading-snug">
              {book.title}
            </h2>
            {book.paragraphs.map((text, index) => (
              <p
                key={index}
                className="measure-prose text-base text-slateMuted leading-relaxed"
              >
                {text}
              </p>
            ))}

            <div className="pt-5 border-t border-hairline max-w-lg">
              <div className="text-sm font-semibold text-ink mb-1.5">
                {book.signup.heading}
              </div>
              <p className="text-xs sm:text-sm text-slateMuted mb-3.5">
                {book.signup.description}
              </p>
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={book.signup.placeholder}
                  className="flex-1 px-4 py-3 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none focus:border-slateRoyal"
                />
                <button
                  type="submit"
                  className="px-5 py-3 rounded-[6px] bg-slateRoyal hover:bg-slateRoyalDark text-white text-sm font-medium transition cursor-pointer shrink-0"
                >
                  {book.signup.buttonLabel}
                </button>
              </form>
              {confirmedEmail && (
                <div className="pt-2.5 text-xs sm:text-sm font-medium text-goldAntique">
                  Thank you! {confirmedEmail} has been added to the Early Reader
                  Launch List for Vimal Rai Verma’s second book.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
