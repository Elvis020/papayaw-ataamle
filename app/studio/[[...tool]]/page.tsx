import type { Metadata } from "next";
import { isConnected } from "@/sanity/env";
import Studio from "./Studio";

export { viewport } from "next-sanity/studio";
export const dynamic = "force-static";
export const metadata: Metadata = {
  title: "Edit site",
  robots: { index: false, follow: false },
  referrer: "same-origin",
};

export default function StudioPage() {
  if (isConnected) return <Studio />;

  return (
    <main className="mx-auto max-w-xl px-5 py-24">
      <h1 className="display text-4xl">The editor isn’t connected yet</h1>
      <p className="mt-6 text-lg">
        Follow “Connect the editor” in README.md, then reload this page.
      </p>
    </main>
  );
}
