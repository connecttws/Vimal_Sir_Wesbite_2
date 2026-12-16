"use client";

import React, { useState } from "react";
import type { BlogPost, CoverOption } from "@/types/site";

interface PublishArticleModalProps {
  isOpen: boolean;
  coverOptions: CoverOption[];
  onClose: () => void;
  onPublish: (post: BlogPost) => void;
}

export default function PublishArticleModal({
  isOpen,
  coverOptions,
  onClose,
  onPublish,
}: PublishArticleModalProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Financial Habits");
  const [image, setImage] = useState(coverOptions[0]?.url ?? "");
  const [summary, setSummary] = useState("");
  const [rawBody, setRawBody] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const paragraphs = rawBody
      .trim()
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    const now = new Date();
    const monthYear = now.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });

    const newPost: BlogPost = {
      id: `essay-${Date.now()}`,
      date: monthYear,
      category,
      readTime: "4 min read",
      title: title.trim(),
      image,
      summary: summary.trim(),
      paragraphs: paragraphs.length ? paragraphs : [rawBody.trim()],
    };

    onPublish(newPost);
    setTitle("");
    setSummary("");
    setRawBody("");
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-[6px] max-w-xl w-full p-6 sm:p-8 relative my-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 text-slateMuted hover:text-ink cursor-pointer"
        >
          ✕
        </button>

        <h3 className="text-2xl font-medium text-ink mb-1.5">
          Publish New Article
        </h3>
        <p className="text-sm text-slateMuted mb-6">
          Add a new essay directly to the Blogs page. Separate paragraphs with a
          blank line.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-ink mb-1">
              Article Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Why Financial Education Matters More Than Product Pitches"
              className="w-full px-3.5 py-2.5 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none focus:border-slateRoyal"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-medium text-ink mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none focus:border-slateRoyal"
              >
                <option value="Financial Habits">Financial Habits</option>
                <option value="Mindset & Life">Mindset &amp; Life</option>
                <option value="Leadership">Leadership</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-ink mb-1">
                Cover Photograph
              </label>
              <select
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none focus:border-slateRoyal"
              >
                {coverOptions.map((option) => (
                  <option key={option.label} value={option.url}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-ink mb-1">
              Two-Line Excerpt *
            </label>
            <textarea
              rows={2}
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Brief summary displayed on the Blogs index..."
              className="w-full px-3.5 py-2.5 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none focus:border-slateRoyal"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-ink mb-1">
              Full Essay Content *
            </label>
            <textarea
              rows={6}
              required
              value={rawBody}
              onChange={(e) => setRawBody(e.target.value)}
              placeholder="Write your essay here..."
              className="w-full px-3.5 py-2.5 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none focus:border-slateRoyal"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-[6px] bg-slateRoyal hover:bg-slateRoyalDark text-white text-sm font-medium transition cursor-pointer"
          >
            Publish Article
          </button>
        </form>
      </div>
    </div>
  );
}
