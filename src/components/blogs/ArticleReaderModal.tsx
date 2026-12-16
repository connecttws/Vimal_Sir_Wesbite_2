"use client";

import React from "react";
import type { BlogPost, SocialLink } from "@/types/site";
import FallbackImage from "../FallbackImage";

interface ArticleReaderModalProps {
  post: BlogPost | null;
  socials: {
    instagram: SocialLink;
    youtube: SocialLink;
  };
  onClose: () => void;
}

export default function ArticleReaderModal({
  post,
  socials,
  onClose,
}: ArticleReaderModalProps) {
  if (!post) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-[6px] max-w-2xl w-full p-6 sm:p-12 relative my-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-6 right-6 text-slateMuted hover:text-ink cursor-pointer"
        >
          ✕
        </button>

        <div className="text-sm text-goldAntique font-medium mb-3">
          {post.date} · {post.category} · {post.readTime}
        </div>
        <h2 className="text-2xl sm:text-4xl font-medium text-ink leading-snug mb-6">
          {post.title}
        </h2>

        <div className="relative aspect-[16/9] rounded-[6px] overflow-hidden bg-ivory mb-8">
          <FallbackImage
            src={post.image}
            fallbackSrc="/Gemini/Gemini_Generated_Image_e546263e15f85d57 (2).webp"
            alt={post.title}
            sizes="(max-width: 768px) 92vw, 576px"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="measure-prose space-y-5 font-serif-editorial text-base sm:text-lg text-ink/90 leading-[1.8]">
          {post.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-5">
            <a
              href={socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-goldAntique hover:underline"
            >
              Instagram ({socials.instagram.handle})
            </a>
            <a
              href={socials.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slateRoyal hover:underline"
            >
              YouTube ({socials.youtube.handle})
            </a>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="font-medium text-slateRoyal hover:underline cursor-pointer"
          >
            Close Essay
          </button>
        </div>
      </div>
    </div>
  );
}
