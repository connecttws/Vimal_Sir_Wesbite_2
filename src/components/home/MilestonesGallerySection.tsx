import React from "react";
import type { GalleryPhoto, MilestoneStat } from "@/types/site";
import FallbackImage from "../FallbackImage";

interface MilestonesGallerySectionProps {
  milestones: MilestoneStat[];
  photos: GalleryPhoto[];
}

export default function MilestonesGallerySection({
  milestones,
  photos,
}: MilestonesGallerySectionProps) {
  return (
    <div className="bg-ivory py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {milestones.map((item) => (
            <div key={item.value}>
              <div className="font-serif-editorial text-3xl sm:text-4xl font-medium text-slateRoyal">
                {item.value}
              </div>
              <div className="text-sm sm:text-base text-slateMuted mt-1.5">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-12 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {photos.map((photo) => (
            <div key={photo.caption}>
              <div className="relative aspect-[4/3] rounded-[6px] overflow-hidden bg-white">
                <FallbackImage
                  src={photo.src}
                  fallbackSrc={photo.fallbackSrc}
                  alt={photo.alt}
                  objectPosition={photo.objectPosition}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 270px"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs sm:text-sm text-slateMuted mt-2.5">
                {photo.caption}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
