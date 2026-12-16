import type { Metadata } from "next";
import React from "react";
import { siteContent } from "@/lib/content";
import BusinessView from "@/components/business/BusinessView";

export const metadata: Metadata = {
  title: `Business & Speaking | ${siteContent.site.brandName}`,
  description: siteContent.business.hero.subtitle,
};

export default function BusinessPage() {
  return <BusinessView data={siteContent.business} />;
}
