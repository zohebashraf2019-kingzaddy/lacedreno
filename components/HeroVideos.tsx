"use client";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const framing = "object-[42%_50%] md:object-[50%_35%]";

/** One full-width clip behind the headline: clippers blending a skin fade. */
export function HeroVideos() {
  const [mode, setMode] = useState<"still" | "video">("still");
  const [playing, setPlaying] = useState(true);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (calm || saver) return;
    const start = () => setMode("video");
    // Let the headline and still paint first.
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  useEffect(() => {
    box.current?.querySelectorAll("video").forEach((v) => (playing ? v.play().catch(() => {}) : v.pause()));
  }, [playing, mode]);

  return (
    <>
      <div ref={box} aria-hidden="true" className="grain absolute inset-0 overflow-hidden bg-charcoal">
        <Image src="/images/shop/hero-clipper-fade.jpg" alt="" fill priority sizes="100vw" className={`object-cover ${framing}`} />
        {mode === "video" && (
          <video
            className={`absolute inset-0 size-full object-cover ${framing}`}
            src="/video/hero-clipper-fade.mp4"
            poster="/images/shop/hero-clipper-fade.jpg"
            autoPlay
            muted
            loop
            playsInline
            tabIndex={-1}
          />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(10_10_10/.72),rgb(10_10_10/.38)_22%,rgb(10_10_10/.45)_55%,rgb(10_10_10/.96)_92%)]" />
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
