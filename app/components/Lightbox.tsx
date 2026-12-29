"use client";

import { useEffect, useRef, useState } from "react";
import type { Photo as PhotoData } from "../content/types";
import Dialog from "./Dialog";
import { Arrow } from "./Icons";
import Photo from "./Photo";

/** Full-screen photo viewer. Swiping is native scrolling, so it feels right on phones. */
export default function Lightbox({
  photos,
  start = 0,
  label,
  onClose,
}: {
  photos: PhotoData[];
  start?: number;
  label: string;
  onClose: () => void;
}) {
  const rail = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(start);

  useEffect(() => {
    const el = rail.current;
    if (el) el.scrollLeft = start * el.clientWidth;
  }, [start]);

  const go = (step: number) =>
    rail.current?.scrollBy({ left: step * rail.current.clientWidth, behavior: "smooth" });

  return (
    <Dialog label={label} onClose={onClose}>
      <div
        ref={rail}
        className="rail h-full"
        onScroll={(e) =>
          setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))
        }
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          go(e.key === "ArrowRight" ? 1 : -1);
        }}
        tabIndex={0}
        role="group"
        aria-label={label}
      >
        {photos.map((photo, i) => (
          <div key={photo.src + i} className="relative h-full w-full shrink-0 snap-center">
            {Math.abs(i - index) <= 1 && (
              <Photo
                photo={photo}
                fill
                sizes="100vw"
                loading="eager"
                className="bg-transparent! object-contain px-0 py-16 md:px-20"
              />
            )}
          </div>
        ))}
      </div>
      {photos.length > 1 && (
        <div className="absolute inset-x-0 bottom-1 flex items-center justify-center gap-6">
          <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous photo" className="grid size-12 place-items-center disabled:opacity-25">
            <Arrow className="size-6 rotate-180" />
          </button>
          <p className="min-w-16 text-center font-semibold tabular-nums" aria-live="polite">
            {index + 1} of {photos.length}
          </p>
          <button type="button" onClick={() => go(1)} disabled={index === photos.length - 1} aria-label="Next photo" className="grid size-12 place-items-center disabled:opacity-25">
            <Arrow className="size-6" />
          </button>
        </div>
      )}
    </Dialog>
  );
}
