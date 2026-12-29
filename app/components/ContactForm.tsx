"use client";

import { useState } from "react";

const TOPICS = ["Book a show", "Brand partnership", "Press or media", "Something else"];
const field =
  "mt-2 w-full rounded-[4px] border-2 border-ink bg-white px-4 py-3 text-lg placeholder:text-ash focus:outline-3 focus:outline-offset-2 focus:outline-sun";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch("https://formspree.io/f/xdaaokyy", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form id="form" onSubmit={submit} className="grid gap-7">
      <fieldset>
        <legend className="font-bold">What’s it about?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {TOPICS.map((topic, i) => (
            <label
              key={topic}
              className="cursor-pointer rounded-[4px] border-2 border-ink px-4 py-2 font-semibold has-checked:bg-ink has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2"
            >
              <input type="radio" name="topic" value={topic} defaultChecked={i === 0} className="sr-only" />
              {topic}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-7 md:grid-cols-2 md:gap-5">
        <label className="font-bold">
          Your name
          <input name="name" type="text" required autoComplete="name" className={field} />
        </label>
        <label className="font-bold">
          Email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className="font-bold">
        Message
        <textarea name="message" required rows={6} placeholder="Date, city, and what you have in mind" className={`${field} font-normal`} />
      </label>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <button type="submit" disabled={status === "sending"} className="btn disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p role="status" className="font-semibold">
          {status === "sent" && "Message sent. You’ll get a reply by email."}
          {status === "error" && (
            <span className="text-curtain">That didn’t send. Try again, or use WhatsApp.</span>
          )}
        </p>
      </div>
    </form>
  );
}
