import React from "react";
import type {
  SocialGem,
  SocialLink,
  VideoHighlight,
  VideoListLink,
} from "@/types/site";
import FallbackImage from "../FallbackImage";

interface VideoSocialSectionProps {
  heading: string;
  subtitle: string;
  videos: VideoHighlight[];
  moreVideosHeading?: string;
  moreVideos?: VideoListLink[];
  gemsHeading?: string;
  gemsSubtitle?: string;
  gems?: SocialGem[];
  socials: {
    instagram: SocialLink;
    youtube: SocialLink;
  };
}

export default function VideoSocialSection({
  heading,
  subtitle,
  videos,
  moreVideosHeading,
  moreVideos,
  gemsHeading,
  gemsSubtitle,
  gems,
  socials,
}: VideoSocialSectionProps) {
  return (
    <div className="bg-white py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-4xl font-medium text-ink mb-2">
              {heading}
            </h2>
            <p className="text-base text-slateMuted leading-relaxed">
              {subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
            <a
              href={socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-goldAntique hover:text-goldAntiqueDark transition"
            >
              Instagram ({socials.instagram.handle}) &rarr;
            </a>
            <a
              href={socials.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slateRoyal hover:underline transition"
            >
              YouTube ({socials.youtube.handle}) &rarr;
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {videos.map((video) => (
            <a
              key={video.title}
              href={video.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block space-y-3"
            >
              <div className="relative aspect-[16/10] rounded-[6px] overflow-hidden bg-ivory">
                <FallbackImage
                  src={video.src}
                  fallbackSrc={video.fallbackSrc}
                  alt={video.title}
                  objectPosition={video.objectPosition}
                  sizes="(max-width: 768px) 92vw, 360px"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-300"
                />
                <div className="absolute inset-0 bg-ink/20 group-hover:bg-ink/30 transition flex items-center justify-center">
                  <div className="w-11 h-11 rounded-full bg-white/95 text-slateRoyal flex items-center justify-center">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <polygon points="8 5 19 12 8 19 8 5" />
                    </svg>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-medium text-ink group-hover:text-slateRoyal transition">
                {video.title}
              </h3>
              <p className="text-xs sm:text-sm text-slateMuted">{video.meta}</p>
            </a>
          ))}
        </div>

        {moreVideos && moreVideos.length > 0 && (
          <div className="mt-12 pt-8 border-t border-hairline">
            {moreVideosHeading && (
              <div className="text-xs font-semibold uppercase tracking-wider text-slateMuted mb-4">
                {moreVideosHeading}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {moreVideos.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 rounded-[6px] border border-hairline bg-ivory/60 hover:bg-ivory hover:border-goldAntique/60 transition flex flex-col justify-between gap-2"
                >
                  <div className="text-sm font-medium text-ink group-hover:text-slateRoyal transition leading-snug">
                    {item.title}
                  </div>
                  <div className="text-xs text-slateMuted flex items-center justify-between gap-2">
                    <span>{item.meta}</span>
                    <span className="text-goldAntique font-medium">&rarr;</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {gems && gems.length > 0 && (
          <div className="mt-16 pt-12 border-t border-hairline">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
              <div>
                {gemsHeading && (
                  <h3 className="text-xl sm:text-2xl font-medium text-ink">
                    {gemsHeading}
                  </h3>
                )}
                {gemsSubtitle && (
                  <p className="text-sm sm:text-base text-slateMuted mt-1">
                    {gemsSubtitle}
                  </p>
                )}
              </div>
              <a
                href={socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-goldAntique hover:text-goldAntiqueDark transition shrink-0"
              >
                Follow {socials.instagram.handle} &rarr;
              </a>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {gems.map((gem) => (
                <a
                  key={gem.src}
                  href={gem.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block space-y-2.5"
                >
                  <div className="relative aspect-[4/5] rounded-[6px] overflow-hidden bg-ink border border-hairline">
                    <FallbackImage
                      src={gem.src}
                      fallbackSrc={gem.fallbackSrc}
                      alt={gem.alt}
                      sizes="(max-width: 1024px) 46vw, 270px"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-300"
                    />
                  </div>
                  <p className="text-xs sm:text-sm text-slateMuted group-hover:text-ink transition">
                    {gem.caption}
                  </p>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
