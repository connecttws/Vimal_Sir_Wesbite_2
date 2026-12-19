import type { Metadata } from "next";
import React from "react";
import { siteContent } from "@/lib/content";
import TestimonialsPageView from "@/components/testimonials/TestimonialsPageView";

export const metadata: Metadata = {
  title: `Testimonials | ${siteContent.site.brandName}`,
  description: siteContent.home.testimonialsPage.subtitle,
};

export default function TestimonialsPage() {
  const { testimonials, testimonialsPage } = siteContent.home;

  return (
    <TestimonialsPageView
      eyebrow={testimonialsPage.eyebrow}
      heading={testimonialsPage.heading}
      subtitle={testimonialsPage.subtitle}
      stats={testimonialsPage.stats}
      items={testimonials.items}
      ctaHeading={testimonialsPage.ctaHeading}
      ctaSubtitle={testimonialsPage.ctaSubtitle}
      ctaLabel={testimonialsPage.ctaLabel}
    />
  );
}
