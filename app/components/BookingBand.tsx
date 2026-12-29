import Link from "next/link";
import { whatsappLink } from "../site";
import { WhatsApp } from "./Icons";

export default function BookingBand({ whatsapp }: { whatsapp: string }) {
  return (
    <section className="bg-sun">
      <div className="wrap grid items-end gap-8 py-16 md:py-24 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div>
          <h2 className="display text-[clamp(2.75rem,9vw,7.5rem)] uppercase leading-[0.9]!">
            Book Papa Yaw
          </h2>
          <p className="mt-5 max-w-[42ch] text-lg font-medium md:text-xl">
            For shows, brand partnerships and media.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappLink(whatsapp, "Hi Papa Yaw, I'd like to book you for ")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            <WhatsApp className="size-5" /> Message on WhatsApp
          </a>
          <Link href="/contact#form" className="btn btn-line">Send an email</Link>
        </div>
      </div>
    </section>
  );
}
