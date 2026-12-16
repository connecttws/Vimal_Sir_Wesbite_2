import React from "react";
import type { ImageAsset, SocialLink } from "@/types/site";
import FallbackImage from "../FallbackImage";

interface AboutBioSectionProps {
  heading: string;
  subtitle: string;
  portrait: ImageAsset;
  paragraphs: string[];
  socials: {
    instagram: SocialLink;
    youtube: SocialLink;
  };
}

export default function AboutBioSection({
  heading,
  subtitle,
  portrait,
  paragraphs,
  socials,
}: AboutBioSectionProps) {
  return (
    <div className="bg-white py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-14">
          <h1 className="text-3xl sm:text-5xl font-medium text-ink leading-tight mb-4">
            {heading}
          </h1>
          <p className="measure-prose text-base sm:text-lg text-slateMuted leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] rounded-[6px] overflow-hidden bg-ivory max-w-md">
              <FallbackImage
                src={portrait.src}
                fallbackSrc={portrait.fallbackSrc}
                alt={portrait.alt}
                objectPosition={portrait.objectPosition ?? "50% 15%"}
                sizes="(max-width: 1024px) 92vw, 448px"
                priority
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 measure-prose space-y-5 text-base text-slateMuted leading-relaxed">
            {paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}

            <div className="pt-4 flex flex-wrap items-center gap-6 text-sm font-medium">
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
        </div>
      </div>
    </div>
  );
}
