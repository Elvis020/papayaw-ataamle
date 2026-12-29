import type { Metadata } from "next";
import BookingBand from "../../components/BookingBand";
import PageHeader from "../../components/PageHeader";
import Photo from "../../components/Photo";
import { getContent } from "../../content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Papa Yaw Ataamle is an award-winning Ghanaian stand-up comedian with four headline specials and shows in Ghana, Togo and Singapore.",
  alternates: { canonical: "/about" },
};

function Prose({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  if (paragraphs.length === 0) return null;
  return (
    <section>
      <h2 className="display text-3xl md:text-4xl">{title}</h2>
      {paragraphs.map((text) => (
        <p key={text} className="mt-5 text-lg leading-relaxed md:text-xl md:leading-relaxed">{text}</p>
      ))}
    </section>
  );
}

export default async function AboutPage() {
  const { home, about } = await getContent();

  const places = new Map<string, string[]>();
  for (const { name, place } of about.venues) {
    places.set(place, [...(places.get(place) ?? []), name]);
  }

  return (
    <>
      <PageHeader title="About" lead={about.intro} />

      <div className="wrap grid gap-12 py-14 md:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Photo
            photo={about.photo}
            sizes="(min-width: 64rem) 42vw, 100vw"
            loading="eager"
            className="aspect-[4/5] h-auto w-full rounded-[4px] object-cover"
          />
        </div>
        <div className="grid max-w-[62ch] content-start gap-14">
          <Prose title="The journey" paragraphs={about.journey} />
          <Prose title="The work" paragraphs={about.work} />
          {about.stats.length > 0 && (
            <dl className="grid grid-cols-2 gap-x-8 gap-y-8 border-t-2 border-ink pt-8">
              {about.stats.map(({ number, label }) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="mt-2 text-lg">{label}</dt>
                  <dd className="display text-4xl md:text-6xl">{number}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      {places.size > 0 && (
        <section className="bg-ink text-white">
          <div className="wrap py-16 md:py-28">
            <h2 className="text-xl font-bold md:text-2xl">Stages he’s played</h2>
            <ul className="mt-8 md:mt-12">
              {[...places].map(([place, venues]) => (
                <li
                  key={place}
                  className="grid items-baseline gap-x-12 gap-y-2 border-t border-white/25 py-5 md:grid-cols-2 md:py-7"
                >
                  <span className="display text-[clamp(2.25rem,6vw,5.5rem)] text-sun">{place}</span>
                  <span className="text-lg md:text-xl">{venues.join(", ")}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {about.media.length > 0 && (
        <section className="wrap py-16 md:py-28">
          <h2 className="text-xl font-bold md:text-2xl">Seen and heard on</h2>
          <ul className="display mt-6 flex flex-wrap gap-x-10 gap-y-4 text-2xl md:mt-8 md:gap-x-14 md:text-4xl">
            {about.media.map((outlet) => (
              <li key={outlet}>{outlet}</li>
            ))}
          </ul>
        </section>
      )}

      <BookingBand whatsapp={home.whatsapp} />
    </>
  );
}
