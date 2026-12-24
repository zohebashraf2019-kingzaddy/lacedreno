"use client";
import { site } from "@/lib/site";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="flex min-h-[85svh] items-center pt-28">
      <div className="wrap">
        <h1 className="text-[clamp(4rem,12vw,11rem)]">This page didn&apos;t load.</h1>
        <p className="mt-8 text-lg">Try again. You can still book online or call {site.phone.display}.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="btn btn-sage">Try again</button>
          <a href={site.links.booking} className="btn btn-line">Book appointment</a>
        </div>
      </div>
    </section>
  );
}
