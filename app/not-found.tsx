import Link from "next/link";
import { Wink } from "./components/Icons";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-content-center justify-items-start gap-6 bg-sun px-5 md:px-10">
      <Wink className="size-20" />
      <h1 className="display text-5xl md:text-8xl">Wrong venue</h1>
      <p className="text-xl">There’s no page at this address.</p>
      <Link href="/" className="btn">Go to the home page</Link>
    </main>
  );
}
