import Image from "next/image";
import type { Barber } from "@/lib/site";

const R = 48.4;

/** Round portrait echoing the logo badge. The cord wraps it when the card is hovered or focused. */
export function Portrait({ barber, sizes, priority }: { barber: Barber; sizes: string; priority?: boolean }) {
  return (
    <div className="relative aspect-square">
      <div className="@container absolute inset-[4.5%] overflow-hidden rounded-full bg-charcoal">
        {barber.photo ? (
          <Image
            src={barber.photo}
            alt={barber.photoAlt ?? barber.name}
            fill
            priority={priority}
            sizes={sizes}
            className="scale-[1.03] object-cover grayscale transition-[filter] duration-700 group-hover:grayscale-0 group-focus-visible:grayscale-0"
          />
        ) : (
          <span
            aria-hidden="true"
            className="grid size-full place-items-center font-display text-[62cqw] font-black leading-none text-sage/25"
          >
            {barber.name[0]}
          </span>
        )}
      </div>
      <svg viewBox="0 0 100 100" className="absolute inset-0 overflow-visible" fill="none" aria-hidden="true">
        <circle cx="50" cy="50" r={R} stroke="#c6d0cd" strokeOpacity=".35" strokeWidth=".5" />
        <circle cx="50" cy="50" r={R} pathLength={1} transform="rotate(-90 50 50)" className="ring-cord" stroke="#c6d0cd" strokeWidth="1.8" />
      </svg>
    </div>
  );
}
