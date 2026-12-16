"use client";

import React, { createContext, useContext, useState } from "react";
import type { BlogPost } from "@/types/site";
import { siteContent } from "@/lib/content";

interface SiteContextValue {
  isBookingOpen: boolean;
  bookingTopic: string;
  openBookingModal: (topic?: string) => void;
  closeBookingModal: () => void;
  blogs: BlogPost[];
  addBlogPost: (post: BlogPost) => void;
}

const SiteContext = createContext<SiteContextValue | undefined>(undefined);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingTopic, setBookingTopic] = useState<string>(
    siteContent.bookingModal.inquiryTypes[0]
  );
  const [blogs, setBlogs] = useState<BlogPost[]>(siteContent.blogs.initialPosts);

  const openBookingModal = (topic?: string) => {
    if (topic) {
      setBookingTopic(topic);
    }
    setIsBookingOpen(true);
  };

  const closeBookingModal = () => {
    setIsBookingOpen(false);
  };

  const addBlogPost = (post: BlogPost) => {
    setBlogs((prev) => [post, ...prev]);
  };

  return (
    <SiteContext.Provider
      value={{
        isBookingOpen,
        bookingTopic,
        openBookingModal,
        closeBookingModal,
        blogs,
        addBlogPost,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error("useSite must be used within a SiteProvider");
  }
  return context;
}
