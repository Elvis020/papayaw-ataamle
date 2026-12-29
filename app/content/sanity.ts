import { defaults } from "./defaults";
import type { Brand, Photo, Show, SiteContent, Venue, Video } from "./types";
import { youtubeId } from "./youtube";

const image = `{
  alt, crop, hotspot,
  "url": asset->url,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height,
  "blur": asset->metadata.lqip,
  "opaque": asset->metadata.isOpaque
}`;

export const contentQuery = `{
  "home": *[_id == "home"][0]{
    ..., heroPhoto ${image}, highlightPhoto ${image}
  },
  "shows": *[_type == "show"]{
    "id": _id, title, repeats, weekday, date, time, address, city, price, ticketUrl,
    flyer ${image}
  },
  "gallery": *[_id == "gallery"][0].photos[] ${image},
  "videos": *[_id == "videos"][0]{ clips[]{ url, title }, full[]{ url, title } },
  "brands": *[_id == "brands"][0].partners[]{ name, role, description, url, photo ${image} },
  "about": *[_id == "about"][0]{ ..., photo ${image} }
}`;

type Maybe<T> = { [K in keyof T]?: T[K] | null };

type RawImage = Maybe<{
  url: string;
  alt: string;
  width: number;
  height: number;
  blur: string;
  opaque: boolean;
  crop: { top: number; bottom: number; left: number; right: number };
  hotspot: { x: number; y: number };
}>;

type RawVideo = Maybe<{ url: string; title: string }>;

export type RawContent = {
  home: Maybe<
    Omit<SiteContent["home"], "heroPhoto" | "highlightPhoto"> & {
      heroPhoto: RawImage;
      highlightPhoto: RawImage;
    }
  > | null;
  shows: (Maybe<Omit<Show, "flyer">> & { id: string; flyer?: RawImage | null })[];
  gallery: RawImage[] | null;
  videos: Maybe<{ clips: RawVideo[]; full: RawVideo[] }> | null;
  brands: (Maybe<Omit<Brand, "photo">> & { photo?: RawImage | null })[] | null;
  about: Maybe<{
    intro: string;
    photo: RawImage;
    journey: string;
    work: string;
    stats: Maybe<{ number: string; label: string }>[];
    venues: Maybe<Venue>[];
    media: string[];
  }> | null;
};

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Applies the crop and focus point he set in the editor. */
export function toPhoto(raw: RawImage | null | undefined, fallbackAlt = ""): Photo | undefined {
  if (!raw?.url || !raw.width || !raw.height) return undefined;

  const crop = raw.crop ?? { top: 0, bottom: 0, left: 0, right: 0 };
  const left = Math.round(crop.left * raw.width);
  const top = Math.round(crop.top * raw.height);
  const width = Math.round(raw.width * (1 - crop.left - crop.right));
  const height = Math.round(raw.height * (1 - crop.top - crop.bottom));
  const cropped = width !== raw.width || height !== raw.height;

  const focus = raw.hotspot && {
    x: clamp((raw.hotspot.x * raw.width - left) / width),
    y: clamp((raw.hotspot.y * raw.height - top) / height),
  };

  return {
    src: cropped ? `${raw.url}?rect=${left},${top},${width},${height}` : raw.url,
    alt: raw.alt || fallbackAlt,
    width,
    height,
    blur: raw.blur ?? undefined,
    focus: focus ? `${Math.round(focus.x * 100)}% ${Math.round(focus.y * 100)}%` : undefined,
    opaque: raw.opaque ?? true,
  };
}

const present = <T>(value: T | null | undefined): value is T => value != null;

const paragraphs = (text?: string | null) =>
  (text ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

const toVideos = (videos?: RawVideo[] | null): Video[] =>
  (videos ?? [])
    .map((v) => {
      const id = youtubeId(v.url);
      return id ? { youtubeId: id, title: v.title ?? "Watch on YouTube" } : null;
    })
    .filter(present);

/** Drops nulls so optional fields are simply missing. */
function clean<T extends object>(value: T) {
  return Object.fromEntries(Object.entries(value).filter(([, v]) => v != null && v !== "")) as {
    [K in keyof T]?: NonNullable<T[K]>;
  };
}

/**
 * Turns the editor's data into what the pages use. Lists he empties stay empty;
 * only single must-have fields fall back to the built-in content.
 */
export function toContent(raw: RawContent): SiteContent {
  const home = clean(raw.home ?? {}) as Partial<NonNullable<RawContent["home"]>>;
  const about = raw.about ?? {};

  return {
    home: {
      tagline: home.tagline ?? defaults.home.tagline,
      heroPhoto: toPhoto(home.heroPhoto, "Papa Yaw Ataamle") ?? defaults.home.heroPhoto,
      highlightTitle: home.highlightTitle ?? defaults.home.highlightTitle,
      highlightText: home.highlightText ?? "",
      highlightPhoto:
        toPhoto(home.highlightPhoto, "Papa Yaw Ataamle") ?? defaults.home.highlightPhoto,
      whatsapp: (home.whatsapp ?? defaults.home.whatsapp).replace(/\D/g, ""),
      instagram: home.instagram ?? undefined,
      youtube: home.youtube ?? undefined,
      tiktok: home.tiktok ?? undefined,
    },
    shows: raw.shows.map(({ flyer, ...show }) => ({
      ...clean(show),
      id: show.id,
      title: show.title ?? "Untitled show",
      repeats: show.repeats ?? "once",
      flyer: toPhoto(flyer, `${show.title ?? "Show"} flyer`),
    })),
    gallery: (raw.gallery ?? []).map((p) => toPhoto(p, "Papa Yaw Ataamle")).filter(present),
    videos: { clips: toVideos(raw.videos?.clips), full: toVideos(raw.videos?.full) },
    brands: (raw.brands ?? []).map(({ photo, ...brand }) => ({
      ...clean(brand),
      name: brand.name ?? "",
      photo: toPhoto(photo, brand.name ?? ""),
    })),
    about: {
      intro: about.intro ?? defaults.about.intro,
      photo: toPhoto(about.photo, "Papa Yaw Ataamle") ?? defaults.about.photo,
      journey: paragraphs(about.journey),
      work: paragraphs(about.work),
      stats: (about.stats ?? []).map((s) => ({ number: s.number ?? "", label: s.label ?? "" })),
      venues: (about.venues ?? []).map((v) => ({ name: v.name ?? "", place: v.place ?? "" })),
      media: about.media ?? [],
    },
  };
}
