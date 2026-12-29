import type { Metadata } from "next";
import ContactForm from "../../components/ContactForm";
import { WhatsApp } from "../../components/Icons";
import PageHeader from "../../components/PageHeader";
import { getContent } from "../../content";
import { whatsappLink } from "../../site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book Papa Yaw Ataamle for a show, brand partnership or interview, by WhatsApp or email.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const { home } = await getContent();

  return (
    <>
      <PageHeader title="Let’s talk" lead="Shows, brand partnerships, press. Tell us what you’re planning." />
      <div className="wrap grid gap-14 py-14 md:py-24 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-24">
        <section>
          <h2 className="display text-3xl md:text-4xl">WhatsApp</h2>
          <p className="mt-4 max-w-[36ch] text-lg">The fastest way to get a reply.</p>
          <a
            href={whatsappLink(home.whatsapp, "Hi Papa Yaw, I'd like to book you for ")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn mt-6"
          >
            <WhatsApp className="size-5" /> +{home.whatsapp}
          </a>
        </section>
        <section>
          <h2 className="display mb-8 text-3xl md:text-4xl">Email</h2>
          <ContactForm />
        </section>
      </div>
    </>
  );
}
