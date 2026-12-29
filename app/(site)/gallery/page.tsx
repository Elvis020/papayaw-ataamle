import type { Metadata } from "next";
import Gallery from "../../components/Gallery";
import PageHeader from "../../components/PageHeader";
import { getContent } from "../../content";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of Papa Yaw Ataamle on stage, backstage and with his audiences.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const { gallery } = await getContent();

  return (
    <>
      <PageHeader title="Gallery" lead="On stage, backstage and in the crowd." />
      <section className="px-2 py-2 md:px-3 md:py-3">
        {gallery.length > 0 ? (
          <Gallery photos={gallery} />
        ) : (
          <p className="wrap py-14 text-lg">New photos are on the way.</p>
        )}
      </section>
    </>
  );
}
