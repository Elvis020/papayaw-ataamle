"use client";

import Image from "next/image";
import { useState } from "react";
import type { Video } from "../content/types";
import Dialog from "./Dialog";
import { Arrow, Play } from "./Icons";

type Shape = "tall" | "wide";

/**
 * YouTube only has the best thumbnail for some videos. For the rest it answers
 * with a 120px grey placeholder, so step down to the size that always exists.
 */
function Thumbnail({ id, shape, sizes }: { id: string; shape: Shape; sizes: string }) {
  const [fallback, setFallback] = useState(false);
  const best = shape === "tall" ? "oardefault" : "maxresdefault";

  const check = (img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth <= 120) setFallback(true);
  };

  return (
    <Image
      key={String(fallback)}
      ref={fallback ? undefined : check}
      onLoad={fallback ? undefined : (e) => check(e.currentTarget)}
      onError={() => setFallback(true)}
      src={`https://i.ytimg.com/vi/${id}/${fallback ? "hqdefault" : best}.jpg`}
      alt=""
      fill
      unoptimized
      sizes={sizes}
      className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
    />
  );
}

export default function Videos({ videos, shape }: { videos: Video[]; shape: Shape }) {
  const [open, setOpen] = useState<number | null>(null);
  const tall = shape === "tall";
  const video = open === null ? null : videos[open];

  return (
    <>
      <ul
        className={
          tall
            ? "rail -mx-5 snap-x gap-4 px-5 [scroll-padding-inline:1.25rem] md:mx-0 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-0"
            : "grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3"
        }
      >
        {videos.map(({ youtubeId, title }, i) => (
          <li key={youtubeId} className={tall ? "relative w-[62vw] max-w-72 shrink-0 snap-start md:w-auto md:max-w-none" : "relative"}>
            <button type="button" onClick={() => setOpen(i)} className="group block w-full text-left">
              <span
                className={`relative block overflow-hidden rounded-[4px] bg-ink ${tall ? "aspect-[9/16]" : "aspect-video"}`}
              >
                <Thumbnail
                  id={youtubeId}
                  shape={shape}
                  sizes={tall ? "(min-width: 48rem) 25vw, 62vw" : "(min-width: 64rem) 33vw, 100vw"}
                />
                <span className="absolute bottom-3 left-3 grid size-12 place-items-center rounded-full bg-sun text-ink">
                  <Play className="size-6" />
                </span>
              </span>
              <span className="mt-3 block text-lg font-bold leading-snug group-hover:underline">
                <span className="sr-only">Play </span>
                {title}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {video && open !== null && (
        <Dialog label={video.title} onClose={() => setOpen(null)}>
          <div className="flex h-full flex-col items-center justify-center gap-4 px-4 pb-5 pt-18">
            <div
              className={
                tall
                  ? "aspect-[9/16] h-full max-h-[calc(100dvh-10rem)] max-w-full"
                  : "aspect-video w-full max-w-[min(72rem,calc((100dvh-11rem)*16/9))]"
              }
            >
              <iframe
                key={video.youtubeId}
                src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&playsinline=1&rel=0`}
                title={video.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="size-full"
              />
            </div>
            <div className="flex w-full max-w-2xl items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setOpen(open - 1)}
                disabled={open === 0}
                aria-label="Previous video"
                className="grid size-12 shrink-0 place-items-center disabled:opacity-25"
              >
                <Arrow className="size-6 rotate-180" />
              </button>
              <p className="text-center font-bold leading-snug">{video.title}</p>
              <button
                type="button"
                onClick={() => setOpen(open + 1)}
                disabled={open === videos.length - 1}
                aria-label="Next video"
                className="grid size-12 shrink-0 place-items-center disabled:opacity-25"
              >
                <Arrow className="size-6" />
              </button>
            </div>
          </div>
        </Dialog>
      )}
    </>
  );
}
