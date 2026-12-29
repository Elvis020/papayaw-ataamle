"use client";

import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS, SITE_NAME } from "../site";
import Dialog from "./Dialog";
import { Wink } from "./Icons";

/** Pulses a link while its page is still loading, for slow connections. */
function LinkLabel({ children }: { children: React.ReactNode }) {
  const { pending } = useLinkStatus();
  return <span className={pending ? "animate-pulse" : undefined}>{children}</span>;
}

export default function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header className="sticky top-0 z-40 bg-sun">
      <div className="wrap flex h-16 items-center justify-between gap-6 md:h-20">
        <Link href="/" className="flex items-center gap-3" aria-label={`${SITE_NAME}, home`}>
          <Wink className="size-9 md:size-10" />
          {pathname !== "/" && (
            <span className="display whitespace-nowrap text-[clamp(0.8rem,4vw,1rem)] md:text-lg">{SITE_NAME}</span>
          )}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={current(href)}
              className="font-semibold decoration-[3px] underline-offset-8 hover:underline aria-[current=page]:underline"
            >
              <LinkLabel>{label}</LinkLabel>
            </Link>
          ))}
          <Link href="/contact" className="btn min-h-11! py-2!">
            <LinkLabel>Contact</LinkLabel>
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-haspopup="dialog"
          className="-mr-2 min-h-11 px-2 text-lg font-bold lg:hidden"
        >
          Menu
        </button>
      </div>

      {menuOpen && (
        <Dialog label="Menu" onClose={() => setMenuOpen(false)} className="bg-sun text-ink">
          <nav aria-label="Main" className="flex min-h-full flex-col justify-end gap-1 px-5 pb-10 pt-20">
            {[...NAV_LINKS, { href: "/contact", label: "Contact" }].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={current(href)}
                onClick={() => setMenuOpen(false)}
                className="display py-1.5 text-[clamp(2.25rem,12vw,4rem)] uppercase decoration-4 underline-offset-8 aria-[current=page]:underline"
              >
                {label}
              </Link>
            ))}
          </nav>
        </Dialog>
      )}
    </header>
  );
}
