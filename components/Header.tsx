"use client";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";
import { BookLink } from "./BookLink";
import { InstagramIcon } from "./Icons";

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const calm = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? "bg-charcoal" : "bg-transparent"}`}
    >
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <Link href="/" aria-label="LACED home" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/laced-badge-dark-bg.svg"
            alt="LACED LLC, est. 2024, Reno, NV"
            width={62}
            height={66}
            className="h-[4.1rem] w-auto"
          />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 text-[0.95rem] font-semibold lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="navlink">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <BookLink className="btn btn-sage max-lg:hidden" />
          <button
            type="button"
            className="grid size-12 place-items-center lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <Menu size={30} />
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        onClose={close}
        aria-label="Menu"
        className="fixed inset-0 h-dvh w-screen overflow-y-auto bg-jet text-off"
      >
        {open && (
          <div className="wrap flex min-h-dvh flex-col pb-8">
            <div className="flex h-20 items-center justify-between">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/brand/laced-script-white.svg" alt="LACED" className="h-10 w-auto" />
              <button type="button" onClick={close} aria-label="Close menu" className="grid size-12 place-items-center">
                <X size={30} />
              </button>
            </div>
            <nav aria-label="Mobile" className="my-auto py-6">
              <ul>
                {[{ label: "Home", href: "/" }, ...nav].map((n, i) => (
                  <motion.li
                    key={n.href}
                    initial={calm ? false : { opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.35, ease: [0.2, 0.7, 0.1, 1] }}
                  >
                    <Link
                      href={n.href}
                      onClick={close}
                      className="block py-1.5 font-display text-[clamp(2.4rem,7.2dvh,3.6rem)] font-black uppercase leading-[0.95]"
                    >
                      {n.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <BookLink className="btn btn-sage w-full" onClick={close} />
            <div className="mt-5 flex justify-between font-semibold">
              <a href={site.phone.href}>{site.phone.display}</a>
              <a href={site.links.instagram} target="_blank" rel="noopener" className="flex items-center gap-2">
                <InstagramIcon /> {site.links.instagramHandle}
              </a>
            </div>
          </div>
        )}
      </dialog>
    </header>
  );
}
