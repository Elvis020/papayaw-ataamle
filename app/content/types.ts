export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Tiny inline preview shown while the real image loads. */
  blur?: string;
  /** CSS object-position, so crops keep the subject in frame. */
  focus?: string;
  /** False when the image has a transparent background (a cutout). */
  opaque?: boolean;
};

export type Show = {
  id: string;
  title: string;
  /** Weekly shows use `weekday`; one-off shows use `date` (YYYY-MM-DD). */
  repeats: "once" | "weekly";
  weekday?: string;
  date?: string;
  time?: string;
  address?: string;
  city?: string;
  price?: string;
  ticketUrl?: string;
  flyer?: Photo;
};

export type Video = { youtubeId: string; title: string };

export type Brand = {
  name: string;
  role?: string;
  description?: string;
  url?: string;
  photo?: Photo;
};

export type Venue = { name: string; place: string };

export type SiteContent = {
  home: {
    tagline: string;
    heroPhoto: Photo;
    highlightTitle: string;
    highlightText: string;
    highlightPhoto: Photo;
    whatsapp: string;
    instagram?: string;
    youtube?: string;
    tiktok?: string;
  };
  shows: Show[];
  gallery: Photo[];
  videos: { clips: Video[]; full: Video[] };
  brands: Brand[];
  about: {
    intro: string;
    photo: Photo;
    journey: string[];
    work: string[];
    stats: { number: string; label: string }[];
    venues: Venue[];
    media: string[];
  };
};
