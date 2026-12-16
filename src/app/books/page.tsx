import type { Metadata } from "next";
import React from "react";
import { siteContent } from "@/lib/content";
import BooksHeaderSection from "@/components/books/BooksHeaderSection";
import PublishedBookSection from "@/components/books/PublishedBookSection";
import UpcomingBookSection from "@/components/books/UpcomingBookSection";
import ReaderReflectionsSection from "@/components/books/ReaderReflectionsSection";

export const metadata: Metadata = {
  title: `Books | ${siteContent.site.brandName}`,
  description: siteContent.books.header.subtitle,
};

export default function BooksPage() {
  const { books } = siteContent;

  return (
    <section className="page-view">
      <BooksHeaderSection
        title={books.header.title}
        subtitle={books.header.subtitle}
      />

      <PublishedBookSection book={books.publishedBook} />

      <UpcomingBookSection book={books.upcomingBook} />

      <ReaderReflectionsSection
        heading={books.readerReflections.heading}
        items={books.readerReflections.items}
      />
    </section>
  );
}
