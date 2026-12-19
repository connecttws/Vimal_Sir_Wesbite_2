import React from "react";
import { siteContent } from "@/lib/content";
import HeroSection from "@/components/home/HeroSection";
import MilestonesGallerySection from "@/components/home/MilestonesGallerySection";
import PhilosophyQuoteSection from "@/components/home/PhilosophyQuoteSection";
import CorePillarsSection from "@/components/home/CorePillarsSection";
import VideoSocialSection from "@/components/home/VideoSocialSection";
import ClientTestimonialsSection from "@/components/home/ClientTestimonialsSection";

export default function HomePage() {
  const { home, site } = siteContent;

  return (
    <section className="page-view">
      <HeroSection
        headline={home.hero.headline}
        bioPrefix={home.hero.bioPrefix}
        bioEmphasis={home.hero.bioEmphasis}
        bioSuffix={home.hero.bioSuffix}
        primaryCta={home.hero.primaryCta}
        secondaryCta={home.hero.secondaryCta}
        portrait={home.hero.portrait}
        socials={site.socials}
      />

      <MilestonesGallerySection
        milestones={home.milestonesGallery.milestones}
        photos={home.milestonesGallery.photos}
      />

      <PhilosophyQuoteSection
        quote={home.philosophyQuote.quote}
        author={home.philosophyQuote.author}
      />

      <CorePillarsSection
        heading={home.corePillars.heading}
        subtitle={home.corePillars.subtitle}
        pillars={home.corePillars.pillars}
      />

      <VideoSocialSection
        heading={home.videoSocialHighlights.heading}
        subtitle={home.videoSocialHighlights.subtitle}
        videos={home.videoSocialHighlights.videos}
        moreVideosHeading={home.videoSocialHighlights.moreVideosHeading}
        moreVideos={home.videoSocialHighlights.moreVideos}
        gemsHeading={home.videoSocialHighlights.gemsHeading}
        gemsSubtitle={home.videoSocialHighlights.gemsSubtitle}
        gems={home.videoSocialHighlights.gems}
        socials={site.socials}
      />

      <ClientTestimonialsSection
        heading={home.testimonials.heading}
        subtitle={home.testimonials.subtitle}
        ctaLabel={home.testimonials.ctaLabel}
        ctaHref="/testimonials"
        items={home.testimonials.items}
      />
    </section>
  );
}
