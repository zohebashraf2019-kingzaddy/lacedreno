"use client";
import { CalendarCheck, MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { BookLink } from "./BookLink";

/** Always in reach on phones, and out of the way while someone is typing. */
export function MobileBar() {
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    const isField = (t: EventTarget | null) => t instanceof HTMLElement && t.matches("input, textarea, select");
    const onIn = (e: FocusEvent) => setTyping(isField(e.target));
    const onOut = () => setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);
  const item = "flex min-h-16 flex-col items-center justify-center gap-1 text-[0.82rem] font-bold";
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_1.5fr] bg-charcoal pb-[env(safe-area-inset-bottom)] text-off lg:hidden ${typing ? "invisible" : ""}`}
    >
      <a href={site.phone.href} className={item}>
        <Phone size={19} aria-hidden /> Call us
      </a>
      <a href={site.links.directions} target="_blank" rel="noopener" className={item}>
        <MapPin size={19} aria-hidden /> Directions
      </a>
      <BookLink className={`${item} bg-sage text-jet`}>
        <CalendarCheck size={19} aria-hidden /> Book now
      </BookLink>
    </div>
  );
}
