import { formatWhen, formatWhere, isToday } from "../content/shows";
import type { Show } from "../content/types";
import { SITE_URL } from "../site";
import Flyer from "./Flyer";

function ShowItem({ show }: { show: Show }) {
  const when = formatWhen(show);
  const where = formatWhere(show);
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${show.title}, ${where}`)}`;
  const share = `https://wa.me/?text=${encodeURIComponent(`${show.title}\n${when}\n${where}\n${SITE_URL}/shows`)}`;

  return (
    <article
      id={show.id}
      className={`grid gap-6 border-t-2 border-ink pt-6 md:gap-12 md:pt-10 lg:gap-20 ${
        show.flyer ? "md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" : ""
      }`}
    >
      {show.flyer && <Flyer photo={show.flyer} title={show.title} />}
      <div>
        {isToday(show) && (
          <p className="mb-4 inline-block rounded-[4px] bg-curtain px-3 py-1 font-bold text-white">
            On today
          </p>
        )}
        <h3 className="display text-[clamp(2.25rem,5.5vw,5rem)]">{show.title}</h3>
        <dl className="mt-6 grid gap-3 text-lg md:mt-8 md:text-xl">
          <div>
            <dt className="sr-only">When</dt>
            <dd className="font-bold">{when}</dd>
          </div>
          {where && (
            <div>
              <dt className="sr-only">Where</dt>
              <dd>{where}</dd>
            </div>
          )}
          {show.price && (
            <div>
              <dt className="sr-only">Price</dt>
              <dd>{show.price}</dd>
            </div>
          )}
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          {show.ticketUrl && (
            <a href={show.ticketUrl} target="_blank" rel="noopener noreferrer" className="btn">Get tickets</a>
          )}
          {where && (
            <a href={directions} target="_blank" rel="noopener noreferrer" className={show.ticketUrl ? "btn btn-line" : "btn"}>
              Directions
            </a>
          )}
          <a href={share} target="_blank" rel="noopener noreferrer" className="btn btn-line">Share on WhatsApp</a>
        </div>
      </div>
    </article>
  );
}

export default function ShowList({ shows }: { shows: Show[] }) {
  if (shows.length === 0) {
    return (
      <p className="border-t-2 border-ink pt-8 text-lg md:text-xl">
        No dates announced right now. New shows appear here first.
      </p>
    );
  }
  return (
    <div className="grid gap-14 md:gap-20">
      {shows.map((show) => (
        <ShowItem key={show.id} show={show} />
      ))}
    </div>
  );
}
