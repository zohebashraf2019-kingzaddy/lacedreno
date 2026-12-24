import Link from "next/link";
import { BookLink } from "@/components/BookLink";

export const metadata = { title: { absolute: "Page not found | LACED Reno" } };

export default function NotFound() {
  return (
    <section className="flex min-h-[85svh] items-center pt-28">
      <div className="wrap">
        <h1 className="text-[clamp(4.5rem,15vw,14rem)]">Bad lineup.</h1>
        <p className="mt-8 max-w-[34rem] text-lg">This page doesn&apos;t exist or has moved. Head back to the shop, or go straight to booking.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-sage">Go to the homepage</Link>
          <BookLink className="btn btn-line" />
        </div>
      </div>
    </section>
  );
}
