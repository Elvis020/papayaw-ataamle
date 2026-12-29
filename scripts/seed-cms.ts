// Copies the site's built-in content into the editor. Run once: npm run cms:seed
// Safe to run again: documents that already exist are left untouched.
import { createReadStream } from "node:fs";
import path from "node:path";
import { getCliClient } from "sanity/cli";
import { buildSeedDocuments } from "../sanity/seed-documents";

async function seed() {
  const client = getCliClient({ apiVersion: "2026-12-01" });

  if (await client.fetch<boolean>(`defined(*[_id == "home"][0]._id)`)) {
    console.log("The editor already has content, nothing to do.");
    return;
  }

  const uploaded = new Map<string, string>();
  const documents = await buildSeedDocuments(async ({ src }) => {
    let id = uploaded.get(src);
    if (!id) {
      const file = path.join(process.cwd(), "public", src);
      const asset = await client.assets.upload("image", createReadStream(file), {
        filename: path.basename(src),
      });
      id = asset._id;
      uploaded.set(src, id);
      console.log(`Uploaded ${src}`);
    }
    return { _type: "image", asset: { _type: "reference", _ref: id } };
  });

  for (const document of documents) await client.createIfNotExists(document);
  console.log(`Done: ${documents.length} documents, ${uploaded.size} photos.`);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
