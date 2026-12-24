"use client";
import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";
import { site } from "@/lib/site";

export function CelebrationVideo() {
  const [on, setOn] = useState(false);
  const watch = `https://www.youtube.com/watch?v=${site.youtubeId}`;
  return (
    <div>
      <div className="relative aspect-video overflow-hidden bg-charcoal">
        {on ? (
          <iframe
            className="absolute inset-0 size-full"
            src={`https://www.youtube-nocookie.com/embed/${site.youtubeId}?autoplay=1&rel=0&playsinline=1`}
            title="LACED Reno celebration video"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 size-full text-left" aria-label="Play the LACED celebration video">
            <Image
              src="/images/shop/skylights.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 66vw, 100vw"
              className="object-cover grayscale transition-transform duration-1000 ease-lace group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-jet/30" />
            <span className="absolute left-1/2 top-1/2 grid size-[clamp(5rem,11vw,9rem)] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-sage text-jet transition-colors group-hover:bg-white">
              <Play className="ml-1 size-2/5" fill="currentColor" aria-hidden />
            </span>
          </button>
        )}
      </div>
      <p className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-1">
        <span>The LACED celebration</span>
        <a href={watch} target="_blank" rel="noopener" className="link font-semibold">
          Watch on YouTube
        </a>
      </p>
    </div>
  );
}

export function CostumeReel() {
  const [on, setOn] = useState(false);
  return (
    <div>
      <div className="relative aspect-[9/16] overflow-hidden bg-charcoal">
        {on ? (
          <video src="/video/reel-costumes.mp4" poster="/images/shop/reel-costumes.jpg" controls autoPlay playsInline className="absolute inset-0 size-full object-cover" />
        ) : (
          <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 size-full" aria-label="Play the Halloween costume giveaway video">
            <Image src="/images/shop/reel-costumes.jpg" alt="A LACED team member beside a table of donated Halloween costumes" fill sizes="(min-width: 1024px) 28vw, 100vw" className="object-cover" />
            <span className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-sage text-jet transition-colors group-hover:bg-white">
              <Play className="ml-1" size={30} fill="currentColor" aria-hidden />
            </span>
          </button>
        )}
      </div>
      <p className="mt-4">Free Halloween costumes for anyone who needed one, given out at the shop.</p>
    </div>
  );
}
