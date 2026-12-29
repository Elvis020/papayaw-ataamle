import { createClient } from "@sanity/client";
import { cache } from "react";
import { apiVersion, dataset, isConnected, projectId } from "@/sanity/env";
import { defaults } from "./defaults";
import { contentQuery, toContent, type RawContent } from "./sanity";
import type { SiteContent } from "./types";

// No Sanity CDN: Next.js already caches the result for a minute, and a second
// cache in front of that could save an old answer right after an edit.
const client = isConnected
  ? createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: "published" })
  : null;

/**
 * Everything the pages need, from the editor if it is connected and filled in,
 * otherwise from defaults.ts. A failed request throws on purpose: Next.js then
 * keeps serving the last good page instead of replacing it with old content.
 */
export const getContent = cache(async (): Promise<SiteContent> => {
  if (!client) return defaults;
  const raw = await client.fetch<RawContent>(contentQuery, {}, { next: { revalidate: 60 } });
  return raw.home ? toContent(raw) : defaults;
});
