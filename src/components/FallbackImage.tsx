"use client";

import React, { useState } from "react";

interface FallbackImageProps {
  src: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
  objectPosition?: string;
}

export default function FallbackImage({
  src,
  fallbackSrc,
  alt,
  className = "",
  objectPosition,
}: FallbackImageProps) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imgSrc}
      alt={alt}
      style={objectPosition ? { objectPosition } : undefined}
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
      }}
      className={className}
    />
  );
}
