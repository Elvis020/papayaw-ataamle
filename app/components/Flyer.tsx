"use client";

import { useState } from "react";
import type { Photo as PhotoData } from "../content/types";
import Lightbox from "./Lightbox";
import Photo from "./Photo";

export default function Flyer({ photo, title }: { photo: PhotoData; title: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={`Enlarge the ${title} flyer`} className="block w-full">
        <Photo photo={photo} sizes="(min-width: 64rem) 36rem, 100vw" className="h-auto w-full rounded-[4px]" />
      </button>
      {open && <Lightbox photos={[photo]} label={photo.alt} onClose={() => setOpen(false)} />}
    </>
  );
}
