import Footer from "../components/Footer";
import Nav from "../components/Nav";
import { getContent } from "../content";
import { SITE_NAME, SITE_URL } from "../site";

// Rebuild pages at most once a minute, so edits show up and shows expire on time.
export const revalidate = 60;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { home } = await getContent();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: SITE_NAME,
        url: SITE_URL,
        image: `${SITE_URL}/images/og-image.png`,
        jobTitle: "Stand-up comedian",
        nationality: { "@type": "Country", name: "Ghana" },
        sameAs: [home.instagram, home.youtube, home.tiktok].filter(Boolean),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main>{children}</main>
      <Footer home={home} />
    </>
  );
}
