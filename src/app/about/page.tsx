import type { Metadata } from "next";
import React from "react";
import { siteContent } from "@/lib/content";
import AboutBioSection from "@/components/about/AboutBioSection";
import AboutGallerySection from "@/components/about/AboutGallerySection";
import GuidingPrinciplesSection from "@/components/about/GuidingPrinciplesSection";
import CareerMilestonesSection from "@/components/about/CareerMilestonesSection";

export const metadata: Metadata = {
  title: `About Us | ${siteContent.site.brandName}`,
  description: siteContent.about.biography.subtitle,
};

export default function AboutPage() {
  const { about, site } = siteContent;

  return (
    <section className="page-view">
      <AboutBioSection
        heading={about.biography.heading}
        subtitle={about.biography.subtitle}
        portrait={about.biography.portrait}
        paragraphs={about.biography.paragraphs}
        socials={site.socials}
      />

      <AboutGallerySection photos={about.gallery} />

      <GuidingPrinciplesSection
        heading={about.guidingPrinciples.heading}
        items={about.guidingPrinciples.items}
      />

      <CareerMilestonesSection
        heading={about.careerMilestones.heading}
        subtitle={about.careerMilestones.subtitle}
        items={about.careerMilestones.items}
      />
    </section>
  );
}
