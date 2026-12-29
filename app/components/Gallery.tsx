"use client";

import { useState, type CSSProperties } from "react";
import type { Photo as PhotoData } from "../content/types";
import Lightbox from "./Lightbox";
import Photo from "./Photo";

export default function Gallery({ photos }: { photos: PhotoData[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <div className="justified">
        {photos.map((photo, i) => (
          <button
            key={photo.src + i}
            type="button"
            onClick={() => setOpen(i)}
            style={{ "--ratio": photo.width / photo.height } as CSSProperties}
            className="group relative overflow-hidden rounded-[4px] bg-mist"
          >
            <Photo
              photo={photo}
              fill
              sizes="(min-width: 48rem) 40vw, 60vw"
              className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>
      {open !== null && (
        <Lightbox photos={photos} start={open} label="Gallery" onClose={() => setOpen(null)} />
      )}
    </>
  );
}
