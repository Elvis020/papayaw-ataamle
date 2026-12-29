import { defaults } from "../app/content/defaults";
import type { Photo, Video } from "../app/content/types";

type ImageRef = { _type: "image"; asset: { _type: "reference"; _ref: string } };
type Upload = (photo: Photo) => Promise<ImageRef>;
export type SeedDocument = { _id: string; _type: string; [field: string]: unknown };

/** Builds the editor's starting documents from the content the site shipped with. */
export async function buildSeedDocuments(upload: Upload) {
  const image = async (photo: Photo) => {
    const focus = photo.focus?.match(/([\d.]+)% ([\d.]+)%/);
    return {
      ...(await upload(photo)),
      alt: photo.alt,
      ...(focus && {
        hotspot: { _type: "sanity.imageHotspot", x: +focus[1] / 100, y: +focus[2] / 100, width: 0.5, height: 0.5 },
        crop: { _type: "sanity.imageCrop", top: 0, bottom: 0, left: 0, right: 0 },
      }),
    };
  };
  const keyed = <T extends object>(type: string, items: T[]) =>
    items.map((item, i) => ({ _key: `${type}-${i}`, _type: type, ...item }));
  const videos = (list: Video[]) =>
    keyed(
      "video",
      list.map((v) => ({ title: v.title, url: `https://www.youtube.com/watch?v=${v.youtubeId}` })),
    );

  const { home, about, shows, gallery, brands } = defaults;

  const documents: SeedDocument[] = [];
  for (const { id, flyer, ...show } of shows) {
    documents.push({
      _id: `show-${id}`,
      _type: "show",
      ...show,
      ...(flyer && { flyer: await image(flyer) }),
    });
  }

  const photos = [];
  for (const photo of gallery) photos.push(await image(photo));

  const partners = [];
  for (const { photo, ...brand } of brands) {
    partners.push({ ...brand, ...(photo && { photo: await image(photo) }) });
  }

  documents.push(
    { _id: "gallery", _type: "gallery", photos: photos.map((p, i) => ({ _key: `photo-${i}`, ...p })) },
    {
      _id: "videos",
      _type: "videos",
      clips: videos(defaults.videos.clips),
      full: videos(defaults.videos.full),
    },
    { _id: "brands", _type: "brands", partners: keyed("partner", partners) },
    {
      _id: "about",
      _type: "about",
      ...about,
      photo: await image(about.photo),
      journey: about.journey.join("\n\n"),
      work: about.work.join("\n\n"),
      stats: keyed("stat", about.stats),
      venues: keyed("venue", about.venues),
    },
    // Last, because the site switches over to the editor once this one exists.
    {
      _id: "home",
      _type: "home",
      ...home,
      heroPhoto: await image(home.heroPhoto),
      highlightPhoto: await image(home.highlightPhoto),
    },
  );
  return documents;
}
