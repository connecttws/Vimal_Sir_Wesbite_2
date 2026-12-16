"use client";

import React, { useState } from "react";
import Image from "next/image";

interface FallbackImageProps {
  src: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
}

export default function FallbackImage({
  src,
  fallbackSrc,
  alt,
  className = "",
  objectPosition,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  priority = false,
  fill = true,
  width = 1200,
  height = 900,
}: FallbackImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const resolvedSrc = failedSrc === src ? fallbackSrc : src;

  const handleError = () => {
    if (resolvedSrc !== fallbackSrc) {
      setFailedSrc(src);
    }
  };

  const style = objectPosition ? { objectPosition } : undefined;

  if (!fill) {
    return (
      <Image
        src={resolvedSrc}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        quality={85}
        priority={priority}
        style={style}
        onError={handleError}
        className={className}
      />
    );
  }

  return (
    <Image
      src={resolvedSrc}
      alt={alt}
      fill
      sizes={sizes}
      quality={85}
      priority={priority}
      style={style}
      onError={handleError}
      className={className}
    />
  );
}
