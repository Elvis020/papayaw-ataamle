import type { Metadata } from "next";
import BookingBand from "../../components/BookingBand";
import PageHeader from "../../components/PageHeader";
import ShowList from "../../components/ShowList";
import { getContent } from "../../content";
import { formatDate, formatWhere, splitShows } from "../../content/shows";
import type { Show } from "../../content/types";
import { SITE_NAME, SITE_URL } from "../../site";

export const metadata: Metadata = {
  title: "Shows",
  description:
    "See Papa Yaw Ataamle live. Upcoming comedy shows in Accra and beyond, with dates, venues and prices.",
  alternates: { canonical: "/shows" },
};

const eventJsonLd = (show: Show) => ({
  "@context": "https://schema.org",
  "@type": "ComedyEvent",
  name: show.title,
  startDate: show.date,
  location: {
    "@type": "Place",
    name: show.address ?? show.city,
    address: formatWhere(show),
  },
  performer: { "@type": "Person", name: SITE_NAME },
  url: show.ticketUrl ?? `${SITE_URL}/shows`,
  ...(show.flyer && { image: new URL(show.flyer.src, SITE_URL).href }),
});

export default async function ShowsPage() {
  const { home, shows } = await getContent();
  const { upcoming, past } = splitShows(shows);
  const dated = upcoming.filter((s) => s.date && (s.address || s.city));

  return (
    <>
      {dated.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(dated.map(eventJsonLd)).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <PageHeader title="Shows" lead="Where to catch Papa Yaw live." />

      <section className="wrap py-14 md:py-20" aria-label="Upcoming shows">
        <ShowList shows={upcoming} />
      </section>

      {past.length > 0 && (
        <section className="wrap pb-20 md:pb-28">
          <h2 className="display mb-6 text-3xl md:mb-8 md:text-4xl">Past shows</h2>
          <ul>
            {past.map((show) => (
              <li
                key={show.id}
                className="grid gap-x-8 gap-y-1 border-t border-ink/20 py-4 text-lg md:grid-cols-[14rem_1fr_1fr]"
              >
                <span className="text-ash">{show.date && formatDate(show.date, false)}</span>
                <span className="font-bold">{show.title}</span>
                <span className="text-ash">{formatWhere(show)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <BookingBand whatsapp={home.whatsapp} />
    </>
  );
}
