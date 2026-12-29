/** Pulls the video ID out of any YouTube link (watch, Shorts, youtu.be, live, embed). */
export function youtubeId(url: string | undefined | null) {
  const match = url?.match(
    /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})(?![\w-])/,
  );
  return match?.[1] ?? null;
}
