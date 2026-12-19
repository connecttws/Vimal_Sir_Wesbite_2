export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  handle: string;
  label: string;
  url: string;
}

export interface ImageAsset {
  src: string;
  fallbackSrc: string;
  alt: string;
  objectPosition?: string;
}

export interface GalleryPhoto extends ImageAsset {
  caption: string;
}

export interface MilestoneStat {
  value: string;
  label: string;
}

export interface PillarItem {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  image: ImageAsset;
}

export interface VideoHighlight {
  title: string;
  meta: string;
  href: string;
  src: string;
  fallbackSrc: string;
  objectPosition?: string;
}

export interface VideoListLink {
  title: string;
  meta: string;
  href: string;
}

export interface SocialGem {
  src: string;
  fallbackSrc: string;
  alt: string;
  caption: string;
  href: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
}

export interface ClientTestimonialItem {
  id: string;
  name: string;
  role: string;
  tenure: string;
  title?: string;
  quote: string;
  paragraphs: string[];
  initials: string;
  image?: ImageAsset;
}

export interface GuidingPrinciple {
  title: string;
  description: string;
}

export interface CareerMilestone {
  period: string;
  title: string;
  description: string;
}

export interface BusinessFilterOption {
  id: "all" | "keynotes" | "workshops" | "education";
  label: string;
}

export interface BusinessPractice {
  category: "keynotes" | "workshops" | "education";
  title: string;
  challenge: string;
  outcome: string;
  ctaLabel: string;
  bookingTopic: string;
  imagePosition: "left" | "right";
  image: ImageAsset;
}

export interface EngagementFormatRow {
  format: string;
  topic: string;
  duration: string;
  audience: string;
}

export interface BookHighlight {
  label: string;
  text: string;
}

export interface BlogPost {
  id: string;
  date: string;
  category: string;
  readTime: string;
  title: string;
  image: string;
  summary: string;
  paragraphs: string[];
}

export interface CoverOption {
  label: string;
  url: string;
}

export interface SiteContent {
  site: {
    brandName: string;
    title: string;
    description: string;
    headerCta: string;
    footerSummary: string;
    email: string;
    copyright: string;
    location: string;
    navItems: NavItem[];
    socials: {
      instagram: SocialLink;
      youtube: SocialLink;
    };
  };
  home: {
    hero: {
      headline: string;
      bioPrefix: string;
      bioEmphasis: string;
      bioSuffix: string;
      primaryCta: string;
      secondaryCta: string;
      portrait: ImageAsset;
    };
    milestonesGallery: {
      milestones: MilestoneStat[];
      photos: GalleryPhoto[];
    };
    philosophyQuote: {
      quote: string;
      author: string;
    };
    corePillars: {
      heading: string;
      subtitle: string;
      pillars: PillarItem[];
    };
    videoSocialHighlights: {
      heading: string;
      subtitle: string;
      videos: VideoHighlight[];
      moreVideosHeading?: string;
      moreVideos?: VideoListLink[];
      gemsHeading?: string;
      gemsSubtitle?: string;
      gems?: SocialGem[];
    };
    testimonials: {
      heading: string;
      subtitle: string;
      ctaLabel: string;
      items: ClientTestimonialItem[];
    };
    testimonialsPage: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      stats: MilestoneStat[];
      ctaHeading: string;
      ctaSubtitle: string;
      ctaLabel: string;
    };
  };
  about: {
    biography: {
      heading: string;
      subtitle: string;
      portrait: ImageAsset;
      paragraphs: string[];
    };
    gallery: GalleryPhoto[];
    guidingPrinciples: {
      heading: string;
      items: GuidingPrinciple[];
    };
    careerMilestones: {
      heading: string;
      subtitle: string;
      items: CareerMilestone[];
    };
  };
  business: {
    hero: {
      headline: string;
      subtitle: string;
      ctaLabel: string;
      ctaTopic: string;
      image: ImageAsset;
    };
    filters: BusinessFilterOption[];
    practices: BusinessPractice[];
    engagementFormats: {
      heading: string;
      subtitle: string;
      rows: EngagementFormatRow[];
    };
    inquiryForm: {
      heading: string;
      subtitle: string;
      formats: string[];
      confirmationMessage: string;
    };
  };
  books: {
    header: {
      title: string;
      subtitle: string;
    };
    publishedBook: {
      badge: string;
      title: string;
      subtitle: string;
      description: string;
      image?: ImageAsset;
      cover: {
        eyebrow: string;
        topSubtitle: string;
        number: string;
        mainTitle: string;
        tagline: string;
        author: string;
        edition: string;
      };
      highlightsTitle: string;
      highlights: BookHighlight[];
      quote: string;
      orderCta: string;
      orderTopic: string;
      bulkOrderCta: string;
      bulkOrderTopic: string;
    };
    upcomingBook: {
      badge: string;
      title: string;
      paragraphs: string[];
      image: ImageAsset;
      signup: {
        heading: string;
        description: string;
        placeholder: string;
        buttonLabel: string;
      };
    };
    readerReflections: {
      heading: string;
      items: TestimonialItem[];
    };
  };
  blogs: {
    header: {
      title: string;
      subtitle: string;
      publishButtonLabel: string;
    };
    categories: string[];
    coverOptions: CoverOption[];
    initialPosts: BlogPost[];
  };
  bookingModal: {
    title: string;
    subtitle: string;
    inquiryTypes: string[];
    confirmationMessage: string;
  };
}
