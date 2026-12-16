import React from "react";
import type { GalleryPhoto } from "@/types/site";
import FallbackImage from "../FallbackImage";

interface AboutGallerySectionProps {
  photos: GalleryPhoto[];
}

export default function AboutGallerySection({
  photos,
}: AboutGallerySectionProps) {
  return (
    <div className="bg-ivory py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {photos.map((photo) => (
            <div key={photo.caption}>
              <div className="relative aspect-square rounded-[6px] overflow-hidden bg-white">
                <FallbackImage
                  src={photo.src}
                  fallbackSrc={photo.fallbackSrc}
                  alt={photo.alt}
                  objectPosition={photo.objectPosition}
                  sizes="(max-width: 768px) 92vw, 360px"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-sm text-slateMuted mt-3">{photo.caption}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
