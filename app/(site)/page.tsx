import Link from "next/link";
import type { CSSProperties } from "react";
import BookingBand from "../components/BookingBand";
import { Arrow } from "../components/Icons";
import Photo from "../components/Photo";
import ShowList from "../components/ShowList";
import Videos from "../components/Videos";
import { getContent } from "../content";
import { formatWhen, isToday, splitShows } from "../content/shows";

function SectionHead({ title, href, more }: { title: string; href: string; more: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 md:mb-12">
      <h2 className="display text-[clamp(2rem,5vw,4rem)]">{title}</h2>
      <Link href={href} className="link">{more}</Link>
    </div>
  );
}

export default async function Home() {
  const { home, shows, videos, gallery, brands } = await getContent();
  const { upcoming } = splitShows(shows);
  const next = upcoming[0];

  return (
    <>
      <section className="hero">
        <div className="wrap pt-4 md:pb-10 md:pt-8">
          <h1 className="display hero-name">
            Papa <br />
            Yaw <br />
            Ataamle
          </h1>
          <p className="mt-5 max-w-[34ch] text-lg font-medium leading-snug md:mt-8 md:max-w-[30ch] md:text-2xl">
            {home.tagline}
          </p>
          <div className="hero-actions">
            <Link href="/videos" className="btn">Watch clips</Link>
            <Link href="/contact" className="btn btn-line">Book a show</Link>
          </div>
        </div>
        <div className="hero-figure" data-opaque={home.heroPhoto.opaque !== false}>
          <Photo
            photo={home.heroPhoto}
            sizes="(min-width: 48rem) 44vw, 82vw"
            preload
            fetchPriority="high"
          />
        </div>
      </section>

      {next && (
        <Link href={`/shows#${next.id}`} className="group block bg-ink text-white">
          <div className="wrap flex items-center justify-between gap-6 py-5 md:py-6">
            <p className="flex flex-col gap-x-8 gap-y-1 text-lg md:flex-row md:flex-wrap md:items-baseline">
              <span className="font-bold text-sun">{isToday(next) ? "On today" : "Next show"}</span>
              <span className="font-bold">{next.title}</span>
              <span className="text-white/80">{formatWhen(next)}</span>
              {next.city && <span className="text-white/80 max-md:hidden">{next.city}</span>}
              {next.price && <span className="text-white/80 max-md:hidden">{next.price}</span>}
            </p>
            <Arrow className="size-7 shrink-0 text-sun transition-transform motion-safe:group-hover:translate-x-1" />
          </div>
        </Link>
      )}

      {videos.clips.length > 0 && (
        <section className="wrap overflow-x-clip py-16 md:py-28">
          <SectionHead title="Latest clips" href="/videos" more="All videos" />
          <Videos videos={videos.clips.slice(0, 4)} shape="tall" />
        </section>
      )}

      <section className="wrap pb-20 md:pb-32">
        <SectionHead title="See him live" href="/shows" more="All shows" />
        <ShowList shows={upcoming.slice(0, 3)} />
      </section>

      <section className="bg-ink text-white">
        <div className="grid lg:grid-cols-2">
          <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:min-h-[46rem]">
            <Photo
              photo={home.highlightPhoto}
              fill
              sizes="(min-width: 64rem) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-5 py-14 md:px-10 md:py-20 lg:px-16 xl:px-24">
            <h2 className="display text-[clamp(2.5rem,5.6vw,5.5rem)] text-sun">{home.highlightTitle}</h2>
            {home.highlightText && (
              <p className="mt-8 max-w-[38ch] text-xl leading-normal md:text-2xl">{home.highlightText}</p>
            )}
            <p className="mt-8">
              <Link href="/about" className="link">More about Papa Yaw</Link>
            </p>
          </div>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="py-16 md:py-28">
          <div className="wrap">
            <SectionHead title="On the road" href="/gallery" more="Full gallery" />
          </div>
          <Link
            href="/gallery"
            aria-label="Open the full gallery"
            className="rail snap-none gap-2 px-5 md:gap-3 md:px-0"
          >
            {gallery.slice(0, 5).map((photo) => {
              const ratio = photo.width / photo.height;
              return (
                <span
                  key={photo.src}
                  style={{ "--ratio": ratio, flexGrow: ratio } as CSSProperties}
                  className="relative h-72 shrink-0 overflow-hidden rounded-[4px] bg-mist [aspect-ratio:var(--ratio)] md:h-auto md:shrink md:basis-0 md:rounded-none"
                >
                  <Photo photo={photo} fill sizes="(min-width: 48rem) 34vw, 70vw" className="object-cover" />
                </span>
              );
            })}
          </Link>
        </section>
      )}

      {brands.length > 0 && (
        <section className="wrap pb-20 md:pb-32">
          <SectionHead title="Brands he works with" href="/brands" more="Partnerships" />
          <ul className="grid gap-8 sm:grid-cols-3 sm:gap-4 md:gap-6">
            {brands.slice(0, 3).map((brand) => (
              <li key={brand.name} className="max-sm:grid max-sm:grid-cols-[7rem_1fr] max-sm:items-center max-sm:gap-5">
                {brand.photo && (
                  <div className="relative aspect-square overflow-hidden rounded-[4px] sm:aspect-[4/5]">
                    <Photo photo={brand.photo} fill sizes="(min-width: 40rem) 33vw, 7rem" className="object-cover" />
                  </div>
                )}
                <div className="sm:mt-4">
                  <h3 className="text-lg font-bold leading-snug md:text-xl">{brand.name}</h3>
                  {brand.role && <p className="mt-1 text-ash">{brand.role}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <BookingBand whatsapp={home.whatsapp} />
    </>
  );
}
