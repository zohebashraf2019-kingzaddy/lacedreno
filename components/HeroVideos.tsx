"use client";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const panels = [
  { id: "left", pos: "object-[50%_40%]" },
  { id: "beard", pos: "object-[18%_45%]" },
  { id: "center", pos: "object-[50%_45%]" },
  { id: "chair", pos: "object-[50%_45%]" },
  { id: "right", pos: "object-[60%_45%]" },
  { id: "fade", pos: "object-[52%_45%]" },
];

/** Six vertical clips side by side, like the row of mirrors in the shop. Tablets get two rows of three, phones load one. */
export function HeroVideos() {
  const [mode, setMode] = useState<"still" | "phone" | "wide">("still");
  const [playing, setPlaying] = useState(true);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (calm || saver) return;
    const wide = matchMedia("(min-width: 768px)");
    const apply = () => setMode(wide.matches ? "wide" : "phone");
    const start = () => {
      apply();
      wide.addEventListener("change", apply);
    };
    // Let the headline and stills paint first.
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      wide.removeEventListener("change", apply);
    };
  }, []);

  useEffect(() => {
    box.current?.querySelectorAll("video").forEach((v) => (playing ? v.play().catch(() => {}) : v.pause()));
  }, [playing, mode]);

  const clip = (id: string, pos: string) => (
    <video
      key={id}
      className={`absolute inset-0 size-full object-cover ${pos}`}
      src={`/video/hero-${id}.mp4`}
      poster={`/images/shop/hero-${id}.jpg`}
      autoPlay
      muted
      loop
      playsInline
      tabIndex={-1}
    />
  );

  return (
    <>
      <div ref={box} aria-hidden="true" className="grain absolute inset-0 grid md:grid-cols-3 md:grid-rows-2 md:gap-1.5 lg:grid-cols-6 lg:grid-rows-1">
        {panels.map((p) => (
          <div key={p.id} className={`relative overflow-hidden bg-charcoal ${p.id === "center" ? "" : "max-md:hidden"}`}>
            <Image
              src={`/images/shop/hero-${p.id}.jpg`}
              alt=""
              fill
              priority={p.id === "center"}
              sizes="(min-width: 1024px) 17vw, (min-width: 768px) 34vw, 100vw"
              className={`object-cover ${p.pos}`}
            />
            {mode === "wide" && clip(p.id, p.pos)}
            {mode === "phone" && p.id === "center" && clip("phone", "object-[50%_40%]")}
          </div>
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(10_10_10/.72),rgb(10_10_10/.12)_22%,rgb(10_10_10/.28)_55%,rgb(10_10_10/.96)_92%)]" />
      </div>
      {mode !== "still" && (
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="absolute right-5 top-24 z-20 grid size-11 place-items-center border border-off/40 bg-jet/50 text-off transition-colors hover:bg-jet"
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      )}
    </>
  );
}
