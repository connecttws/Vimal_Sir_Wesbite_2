"use client";

import React, { useState } from "react";
import type { BlogPost, CoverOption, SocialLink } from "@/types/site";
import { useSite } from "../SiteContext";
import FallbackImage from "../FallbackImage";
import ArticleReaderModal from "./ArticleReaderModal";
import PublishArticleModal from "./PublishArticleModal";

interface BlogsViewProps {
  header: {
    title: string;
    subtitle: string;
    publishButtonLabel: string;
  };
  categories: string[];
  coverOptions: CoverOption[];
  socials: {
    instagram: SocialLink;
    youtube: SocialLink;
  };
}

export default function BlogsView({
  header,
  categories,
  coverOptions,
  socials,
}: BlogsViewProps) {
  const { blogs, addBlogPost } = useSite();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);
  const [isPublishOpen, setIsPublishOpen] = useState(false);

  const filteredPosts =
    activeCategory === "all"
      ? blogs
      : blogs.filter((post) => post.category === activeCategory);

  const handlePublish = (newPost: BlogPost) => {
    addBlogPost(newPost);
    setIsPublishOpen(false);
    setReadingPost(newPost);
  };

  return (
    <section className="page-view">
      <div className="bg-white pt-20 lg:pt-28 pb-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h1 className="text-3xl sm:text-5xl font-medium text-ink leading-tight mb-4">
                {header.title}
              </h1>
              <p className="measure-prose text-base sm:text-lg text-slateMuted leading-relaxed">
                {header.subtitle}
              </p>
            </div>

            {/* <div>
              <button
                type="button"
                onClick={() => setIsPublishOpen(true)}
                className="px-4 py-2.5 rounded-[6px] border border-hairline hover:border-slateRoyal text-sm font-medium text-slateRoyal transition cursor-pointer"
              >
                {header.publishButtonLabel}
              </button>
            </div> */}
          </div>

          <div className="flex flex-wrap gap-7 border-b border-hairline text-sm">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={
                    active
                      ? "pb-3 border-b-2 border-goldAntique text-slateRoyal font-semibold transition cursor-pointer"
                      : "pb-3 border-b-2 border-transparent text-slateMuted hover:text-ink transition cursor-pointer"
                  }
                >
                  {cat === "all" ? "All Essays" : cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-ivory py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-14">
            {filteredPosts.map((post) => (
              <article key={post.id} className="space-y-4">
                <button
                  type="button"
                  onClick={() => setReadingPost(post)}
                  className="relative block w-full aspect-[16/10] rounded-[6px] overflow-hidden bg-white cursor-pointer group"
                >
                  <FallbackImage
                    src={post.image}
                    fallbackSrc="/Gemini/Gemini_Generated_Image_e546263e15f85d57 (2).webp"
                    alt={post.title}
                    sizes="(max-width: 768px) 92vw, 540px"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-300"
                  />
                </button>
                <div className="text-xs sm:text-sm text-goldAntique font-medium">
                  {post.date} · {post.category} · {post.readTime}
                </div>
                <h2 className="text-2xl font-medium text-ink leading-snug">
                  <button
                    type="button"
                    onClick={() => setReadingPost(post)}
                    className="text-left hover:text-slateRoyal transition cursor-pointer"
                  >
                    {post.title}
                  </button>
                </h2>
                <p className="measure-prose text-sm sm:text-base text-slateMuted leading-relaxed">
                  {post.summary}
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() => setReadingPost(post)}
                    className="text-sm sm:text-base font-medium text-goldAntique hover:text-goldAntiqueDark transition cursor-pointer"
                  >
                    Read Essay &rarr;
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <ArticleReaderModal
        post={readingPost}
        socials={socials}
        onClose={() => setReadingPost(null)}
      />

      <PublishArticleModal
        isOpen={isPublishOpen}
        coverOptions={coverOptions}
        onClose={() => setIsPublishOpen(false)}
        onPublish={handlePublish}
      />
    </section>
  );
}
