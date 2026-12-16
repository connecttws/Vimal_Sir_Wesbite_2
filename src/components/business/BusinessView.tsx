"use client";

import React, { useState } from "react";
import type { SiteContent } from "@/types/site";
import { useSite } from "../SiteContext";
import FallbackImage from "../FallbackImage";
import EngagementFormatsTable from "./EngagementFormatsTable";
import SpeakingInquiryForm from "./SpeakingInquiryForm";

interface BusinessViewProps {
  data: SiteContent["business"];
}

export default function BusinessView({ data }: BusinessViewProps) {
  const { openBookingModal } = useSite();
  const [activeFilter, setActiveFilter] = useState<
    "all" | "keynotes" | "workshops" | "education"
  >("all");

  const filteredPractices =
    activeFilter === "all"
      ? data.practices
      : data.practices.filter((item) => item.category === activeFilter);

  return (
    <section className="page-view">
      {/* 1. Hero & Underline Text-Tab Filter on #FFFFFF */}
      <div className="bg-white pt-20 lg:pt-28 pb-12">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h1 className="text-3xl sm:text-5xl font-medium text-ink leading-tight">
                {data.hero.headline}
              </h1>
              <p className="measure-prose text-base sm:text-lg text-slateMuted leading-relaxed">
                {data.hero.subtitle}
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => openBookingModal(data.hero.ctaTopic)}
                  className="px-6 py-3.5 rounded-[6px] bg-slateRoyal hover:bg-slateRoyalDark text-white text-sm sm:text-base font-medium transition cursor-pointer"
                >
                  {data.hero.ctaLabel}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] rounded-[6px] overflow-hidden bg-ivory">
                <FallbackImage
                  src={data.hero.image.src}
                  fallbackSrc={data.hero.image.fallbackSrc}
                  alt={data.hero.image.alt}
                  objectPosition={data.hero.image.objectPosition}
                  sizes="(max-width: 1024px) 92vw, 540px"
                  priority
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-7 border-b border-hairline text-sm pt-4">
            {data.filters.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={
                    active
                      ? "pb-3 border-b-2 border-goldAntique text-slateRoyal font-semibold transition cursor-pointer"
                      : "pb-3 border-b-2 border-transparent text-slateMuted hover:text-ink transition cursor-pointer"
                  }
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Problem-to-Outcome Breakdown on #F7F5F0 */}
      <div className="bg-ivory py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-20">
          {filteredPractices.map((practice) => (
            <div
              key={practice.title}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div
                className={`lg:col-span-6 ${
                  practice.imagePosition === "right" ? "lg:order-2" : ""
                }`}
              >
                <div className="relative aspect-[4/3] rounded-[6px] overflow-hidden bg-white">
                  <FallbackImage
                    src={practice.image.src}
                    fallbackSrc={practice.image.fallbackSrc}
                    alt={practice.image.alt}
                    objectPosition={practice.image.objectPosition}
                    sizes="(max-width: 1024px) 92vw, 540px"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div
                className={`lg:col-span-6 space-y-4 ${
                  practice.imagePosition === "right" ? "lg:order-1" : ""
                }`}
              >
                <h2 className="text-2xl sm:text-3xl font-medium text-ink">
                  {practice.title}
                </h2>
                <p className="text-sm sm:text-base text-slateMuted leading-relaxed">
                  <strong className="text-ink font-medium">
                    The Challenge:
                  </strong>{" "}
                  {practice.challenge}
                </p>
                <p className="text-sm sm:text-base text-slateMuted leading-relaxed">
                  <strong className="text-ink font-medium">The Outcome:</strong>{" "}
                  {practice.outcome}
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => openBookingModal(practice.bookingTopic)}
                    className="text-sm sm:text-base font-medium text-goldAntique hover:text-goldAntiqueDark transition cursor-pointer"
                  >
                    {practice.ctaLabel} &rarr;
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Engagement Formats Table on #FFFFFF */}
      <EngagementFormatsTable
        heading={data.engagementFormats.heading}
        subtitle={data.engagementFormats.subtitle}
        rows={data.engagementFormats.rows}
      />

      {/* 4. Speaking & Workshop Inquiry Form on #F7F5F0 */}
      <SpeakingInquiryForm
        heading={data.inquiryForm.heading}
        subtitle={data.inquiryForm.subtitle}
        formats={data.inquiryForm.formats}
        confirmationMessage={data.inquiryForm.confirmationMessage}
      />
    </section>
  );
}
