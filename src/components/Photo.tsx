"use client";

import Image, { type ImageLoaderProps } from "next/image";
import { useState } from "react";
import { unsplashUrl, type StockPhoto } from "@/lib/catalog/photos";

const unsplashLoader = ({ src, width, quality }: ImageLoaderProps) => unsplashUrl({ id: src }, width, quality ?? 72);

/**
 * A stock photo that fills its (relative) parent. Shows the photo's dominant colour
 * with a soft shimmer until the image has loaded, then fades it in.
 */
export function Photo({
  photo,
  sizes,
  priority = false,
  className = "",
}: {
  photo: StockPhoto;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <span className="photo-frame absolute inset-0 block overflow-hidden" style={{ backgroundColor: photo.color }} data-loaded={loaded || undefined}>
      <Image
        loader={unsplashLoader}
        src={photo.id}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        onLoad={() => setLoaded(true)}
        className={`photo-img object-cover ${className}`}
        style={{ objectPosition: photo.focus ?? "center" }}
      />
    </span>
  );
}
