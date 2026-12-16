import type { Metadata } from "next";
import React from "react";
import { siteContent } from "@/lib/content";
import BlogsView from "@/components/blogs/BlogsView";

export const metadata: Metadata = {
  title: `Blogs & Essays | ${siteContent.site.brandName}`,
  description: siteContent.blogs.header.subtitle,
};

export default function BlogsPage() {
  const { blogs, site } = siteContent;

  return (
    <BlogsView
      header={blogs.header}
      categories={blogs.categories}
      coverOptions={blogs.coverOptions}
      socials={site.socials}
    />
  );
}
