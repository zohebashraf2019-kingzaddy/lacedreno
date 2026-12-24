"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { barbers, categories, priceLabel } from "@/lib/site";
import { BookLink } from "./BookLink";

const rows = Object.fromEntries(
  categories.map((c) => [
    c.id,
    barbers
      .flatMap((b) => b.services.filter((s) => s.category === c.id).map((s) => ({ b, s })))
      .sort((x, y) => x.s.price - y.s.price),
  ]),
);

/** Pick a service, then compare every barber who does it. Prices come from lib/site.ts. */
export function ServiceMenu() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + categories.length) % categories.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div
        role="tablist"
        aria-label="Services"
        onKeyDown={onKey}
        className="no-bar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0"
      >
        {categories.map((c, i) => {
          const on = i === active;
          return (
            <button
              key={c.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={on}
              aria-controls={`panel-${c.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`shrink-0 whitespace-nowrap font-display font-black uppercase leading-none transition-colors max-lg:min-h-12 max-lg:border-2 max-lg:border-jet max-lg:px-4 max-lg:text-xl lg:py-2 lg:text-left lg:text-[clamp(2.75rem,4.4vw,4.4rem)] ${
                on ? "max-lg:bg-jet max-lg:text-off lg:text-jet" : "lg:text-jet/45 lg:hover:text-jet"
              }`}
            >
              {c.name}
            </button>
          );
        })}
      </div>

      {categories.map((c, i) => (
        <div
          key={c.id}
          role="tabpanel"
          id={`panel-${c.id}`}
          aria-labelledby={`tab-${c.id}`}
          hidden={i !== active}
          className="lg:col-start-2 lg:row-start-1"
        >
          <div className="grid grid-cols-[7rem_1fr] items-end gap-5 sm:grid-cols-[11rem_1fr] sm:gap-7">
            <div className="relative aspect-[4/5] overflow-hidden bg-charcoal">
              <Image src={c.image} alt={c.alt} fill sizes="(min-width: 640px) 176px, 112px" className="object-cover" />
            </div>
            <div className="pb-1">
              <h3 className="text-4xl sm:text-5xl">{c.name}</h3>
              <p className="mt-3 max-w-sm">{c.blurb}</p>
            </div>
          </div>
          <ul className="mt-7 border-t-2 border-jet">
            {rows[c.id].map(({ b, s }) => (
              <li
                key={b.slug + s.name}
                className="grid grid-cols-[1fr_auto_auto] items-center gap-x-4 border-b border-jet/20 py-3 sm:gap-x-7"
              >
                <div className="min-w-0">
                  <Link href={`/barbers/${b.slug}`} className="link font-bold">
                    {b.name}
                  </Link>
                  <p className="text-[0.92rem] leading-snug text-jet/75">
                    {s.name}, {s.time}
                    {s.note && <span className="block">{s.note}</span>}
                  </p>
                </div>
                <p className="text-right font-display text-2xl font-black leading-none sm:text-3xl">
                  {s.from && <span className="block font-body text-xs font-semibold">From</span>}${s.price}
                </p>
                <BookLink
                  href={b.booking}
                  className="btn btn-jet !min-h-11 !px-4 !text-lg"
                  label={`Book ${s.name} with ${b.name}, ${priceLabel(s)}`}
                >
                  Book
                </BookLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
