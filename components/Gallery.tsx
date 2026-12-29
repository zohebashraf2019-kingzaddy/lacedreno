"use client";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { gallery, galleryFilters, galleryPreview, type GalleryFilter, type GalleryItem } from "@/lib/site";

/** Plays silently while on screen. Falls back to the still when motion is reduced. */
function LoopTile({ item }: { item: GalleryItem }) {
  const video = useRef<HTMLVideoElement>(null);
  const calm = useReducedMotion();
  useEffect(() => {
    const v = video.current;
    if (!v || calm) return;
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 });
    seen.observe(v);
    return () => {
      seen.disconnect();
      v.pause();
    };
  }, [calm]);
  return (
    <video
      ref={video}
      src={item.video}
      poster={item.src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className="absolute inset-0 size-full object-cover"
    />
  );
}

/** `preview` is the short homepage version: newest video and photos, no filters. */
export function Gallery({ preview = false }: { preview?: boolean }) {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [index, setIndex] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const dialog = useRef<HTMLDialogElement>(null);
  const calm = useReducedMotion();
  const items = preview ? galleryPreview : filter === "All" ? gallery : gallery.filter((g) => g.tags.includes(filter));
  const open = index !== null;
  const current = open ? items[index] : null;

  useEffect(() => {
    const d = dialog.current;
    if (open && d && !d.open) d.showModal();
    if (!open && d?.open) d.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const go = (step: number) => {
    setDir(step);
    setIndex((i) => (i === null ? i : (i + step + items.length) % items.length));
  };

  return (
    <>
      {preview ? (
        <ul className="mt-12 grid grid-cols-2 gap-2.5 md:grid-cols-5 md:gap-4">
          {items.map((g, i) => (
            <li key={g.src} className={g.video ? "col-span-2 md:row-span-2" : ""}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${g.video ? "Play video" : "View photo"}: ${g.alt}`}
                className={`group relative block w-full overflow-hidden bg-jet ${g.video ? "aspect-video md:aspect-auto md:h-full" : "aspect-square"}`}
              >
                {g.video ? (
                  <LoopTile item={g} />
                ) : (
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(min-width: 768px) 20vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-lace group-hover:scale-[1.04]"
                  />
                )}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <>
          <div role="group" aria-label="Filter the gallery" className="no-bar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 py-1">
            {galleryFilters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={f === filter}
                onClick={() => setFilter(f)}
                className={`min-h-11 shrink-0 border px-4 text-[0.95rem] font-semibold transition-colors ${
                  f === filter ? "border-sage bg-sage text-jet" : "border-off/35 hover:border-off"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <ul className="mt-8 columns-2 gap-2.5 md:columns-3 md:gap-4 xl:columns-4">
            {items.map((g, i) => (
              <li key={g.src} className="mb-2.5 break-inside-avoid md:mb-4">
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`${g.video ? "Play video" : "View photo"}: ${g.alt}`}
                  className="group relative block w-full overflow-hidden bg-jet"
                >
                  <Image
                    src={g.src}
                    alt={g.alt}
                    width={g.width}
                    height={g.height}
                    sizes="(min-width: 1280px) 320px, (min-width: 768px) 33vw, 50vw"
                    className="unmask h-auto w-full transition-transform duration-700 ease-lace group-hover:scale-[1.04]"
                  />
                  {g.video && (
                    <span className="absolute bottom-3 left-3 grid size-12 place-items-center rounded-full bg-sage text-jet">
                      <Play size={20} fill="currentColor" aria-hidden />
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      <dialog
        ref={dialog}
        aria-label="Gallery viewer"
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        className="fixed inset-0 h-dvh w-screen overflow-hidden bg-transparent text-off"
      >
        {current && (
          <>
            <div className="absolute inset-0" onClick={() => setIndex(null)} />
            <AnimatePresence initial={false} mode="popLayout" custom={dir}>
              <motion.figure
                key={current.src}
                custom={dir}
                initial={calm ? false : { opacity: 0, x: dir * 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={calm ? undefined : { opacity: 0, x: dir * -80 }}
                transition={{ duration: 0.3, ease: [0.2, 0.7, 0.1, 1] }}
                drag={current.video ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70 || info.velocity.x < -500) go(1);
                  else if (info.offset.x > 70 || info.velocity.x > 500) go(-1);
                }}
                className="pointer-events-none absolute inset-0 grid grid-rows-[minmax(0,1fr)_auto] place-items-center px-4 pb-24 pt-20"
              >
                {current.video ? (
                  <video
                    src={current.video}
                    poster={current.src}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="pointer-events-auto h-full max-h-full w-auto max-w-full object-contain"
                  />
                ) : (
                  <Image
                    src={current.src}
                    alt={current.alt}
                    width={current.width}
                    height={current.height}
                    sizes="100vw"
                    draggable={false}
                    className="pointer-events-auto h-full max-h-full w-auto max-w-full touch-pan-y select-none object-contain"
                  />
                )}
                <figcaption className="mt-4 max-w-xl text-center">{current.alt}</figcaption>
              </motion.figure>
            </AnimatePresence>
            <button
              type="button"
              autoFocus
              onClick={() => setIndex(null)}
              aria-label="Close"
              className="absolute right-4 top-4 grid size-12 place-items-center bg-charcoal hover:bg-sage hover:text-jet"
            >
              <X />
            </button>
            <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-5">
              <button type="button" onClick={() => go(-1)} aria-label="Previous" className="grid size-12 place-items-center bg-charcoal hover:bg-sage hover:text-jet">
                <ChevronLeft />
              </button>
              <p className="min-w-16 text-center tabular-nums" aria-live="polite">
                {index! + 1} of {items.length}
              </p>
              <button type="button" onClick={() => go(1)} aria-label="Next" className="grid size-12 place-items-center bg-charcoal hover:bg-sage hover:text-jet">
                <ChevronRight />
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
