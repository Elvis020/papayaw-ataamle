import type { Metadata } from "next";
import PageHeader from "../../components/PageHeader";
import Videos from "../../components/Videos";
import { getContent } from "../../content";

export const metadata: Metadata = {
  title: "Videos",
  description: "Watch Papa Yaw Ataamle: stand-up clips, full sets and TV appearances.",
  alternates: { canonical: "/videos" },
};

export default async function VideosPage() {
  const { home, videos } = await getContent();

  return (
    <>
      <PageHeader title="Videos" lead="Clips, full sets and TV appearances." />

      {videos.clips.length > 0 && (
        <section className="wrap overflow-x-clip py-14 md:py-20">
          <h2 className="display mb-8 text-3xl md:mb-10 md:text-5xl">Short clips</h2>
          <Videos videos={videos.clips} shape="tall" />
        </section>
      )}

      {videos.full.length > 0 && (
        <section className="wrap py-10 md:py-14">
          <h2 className="display mb-8 text-3xl md:mb-10 md:text-5xl">Full videos</h2>
          <Videos videos={videos.full} shape="wide" />
        </section>
      )}

      {home.youtube && (
        <section className="wrap pb-20 pt-6 md:pb-28">
          <a href={home.youtube} target="_blank" rel="noopener noreferrer" className="btn">
            Subscribe on YouTube
          </a>
        </section>
      )}
    </>
  );
}
