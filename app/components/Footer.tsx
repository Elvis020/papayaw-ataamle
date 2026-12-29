import Link from "next/link";
import type { SiteContent } from "../content/types";
import { NAV_LINKS, SITE_NAME } from "../site";
import { Wink } from "./Icons";

export default function Footer({ home }: { home: SiteContent["home"] }) {
  const socials = [
    { label: "Instagram", href: home.instagram },
    { label: "TikTok", href: home.tiktok },
    { label: "YouTube", href: home.youtube },
  ].filter((s) => s.href);

  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1fr_auto_auto] md:gap-20 md:py-20">
        <div>
          <Wink className="size-14 text-sun" />
          <p className="mt-6 text-white/70">
            © {new Date().getFullYear()} {SITE_NAME}
          </p>
        </div>
        <ul className="grid grid-cols-2 content-start gap-x-12 gap-y-3 font-semibold">
          {[...NAV_LINKS, { href: "/contact", label: "Contact" }].map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="hover:text-sun">{label}</Link>
            </li>
          ))}
        </ul>
        <ul className="grid content-start gap-3 font-semibold">
          {socials.map(({ label, href }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-sun">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
