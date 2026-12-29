"use client";

import Image, { type ImageLoaderProps, type ImageProps } from "next/image";
import type { Photo as PhotoData } from "../content/types";

/** Photos from the editor are resized by Sanity's own image CDN. */
function sanityLoader({ src, width, quality }: ImageLoaderProps) {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  url.searchParams.set("fit", "max");
  url.searchParams.set("auto", "format");
  return url.href;
}

type Props = Omit<ImageProps, "src" | "alt" | "width" | "height" | "loader" | "placeholder"> & {
  photo: PhotoData;
  sizes: string;
};

export default function Photo({ photo, fill, className = "", style, ...rest }: Props) {
  const cutout = photo.opaque === false;
  return (
    <Image
      {...rest}
      src={photo.src}
      alt={photo.alt}
      {...(fill ? { fill } : { width: photo.width, height: photo.height })}
      loader={photo.src.startsWith("http") ? sanityLoader : undefined}
      placeholder={photo.blur && !cutout ? "blur" : "empty"}
      blurDataURL={photo.blur}
      className={`${cutout ? "" : "bg-mist"} ${className}`}
      style={{ objectPosition: photo.focus, ...style }}
    />
  );
}
