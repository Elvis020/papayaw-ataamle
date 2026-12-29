import type { Metadata } from "next";
import BookingBand from "../../components/BookingBand";
import PageHeader from "../../components/PageHeader";
import Photo from "../../components/Photo";
import { getContent } from "../../content";

export const metadata: Metadata = {
  title: "Brand partnerships",
  description:
    "The brands Papa Yaw Ataamle works with, and how to partner with him on a campaign.",
  alternates: { canonical: "/brands" },
};

export default async function BrandsPage() {
  const { home, brands } = await getContent();

  return (
    <>
      <PageHeader
        title="Brands"
        lead="Papa Yaw works with leading brands on content people actually want to watch."
      />
      <section className="wrap grid gap-16 py-14 md:gap-24 md:py-24">
        {brands.map((brand) => (
          <article key={brand.name} className="grid items-center gap-6 md:grid-cols-2 md:gap-14 lg:gap-24">
            {brand.photo && (
              <div className="relative aspect-[5/4] overflow-hidden rounded-[4px] md:aspect-square">
                <Photo photo={brand.photo} fill sizes="(min-width: 48rem) 50vw, 100vw" className="object-cover" />
              </div>
            )}
            <div>
              <h2 className="display text-[clamp(2rem,4.4vw,4rem)]">{brand.name}</h2>
              {brand.role && <p className="mt-5 text-lg font-bold md:text-xl">{brand.role}</p>}
              {brand.description && (
                <p className="mt-2 max-w-[46ch] text-lg md:text-xl">{brand.description}</p>
              )}
              {brand.url && (
                <p className="mt-6">
                  <a href={brand.url} target="_blank" rel="noopener noreferrer" className="link">
                    Visit their website
                  </a>
                </p>
              )}
            </div>
          </article>
        ))}
      </section>
      <BookingBand whatsapp={home.whatsapp} />
    </>
  );
}
