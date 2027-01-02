import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookLink } from "@/components/BookLink";
import { InstagramIcon } from "@/components/Icons";
import { Portrait } from "@/components/Portrait";
import { barbers, categories, lowestPrice, pricesCheckedOn, priceLabel, site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { barberJsonLd, breadcrumbJsonLd, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => barbers.map((b) => ({ slug: b.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const b = barbers.find((x) => x.slug === slug);
  if (!b) return {};
  return pageMeta(
    `${b.name} at LACED Reno | Prices & Booking`,
    `Book ${b.name} at LACED, 2317 Kietzke Lane, Reno. See services, times and prices from $${lowestPrice(b)}.`,
    `/barbers/${slug}`,
  );
}

export default async function BarberPage({ params }: Props) {
  const { slug } = await params;
  const i = barbers.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const b = barbers[i];
  const others = barbers.filter((x) => x.slug !== slug);
  const groups = categories
    .map((c) => ({ c, items: b.services.filter((s) => s.category === c.id) }))
    .filter((g) => g.items.length);

  return (
    <>
      <JsonLd data={barberJsonLd(b)} />
      <JsonLd data={breadcrumbJsonLd(b.name, `/barbers/${b.slug}`)} />
      <section className="pb-20 pt-32 lg:pt-40">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div className="ring-on mx-auto w-full max-w-md lg:max-w-none">
            <Portrait barber={b} sizes="(min-width: 1024px) 40vw, 90vw" priority />
          </div>
          <div>
            <Link href="/#barbers" className="link font-semibold text-sage">All barbers</Link>
            <h1 className="mt-6 text-[clamp(4.25rem,11vw,10rem)]">{b.name}</h1>
            <p className="mt-6 max-w-[34rem] text-lg">
              {b.bio ?? `Cutting at LACED on Kietzke Lane in Reno. Services from $${lowestPrice(b)}.`}
            </p>
            {b.policy && <p className="mt-3 max-w-[34rem] text-lg">{b.policy}</p>}
            <div className="mt-9 flex flex-wrap gap-3">
              <BookLink href={b.booking}>Book with {b.name}</BookLink>
              {b.instagram && (
                <a href={`https://www.instagram.com/${b.instagram}/`} target="_blank" rel="noopener" className="btn btn-line !normal-case">
                  <InstagramIcon /> @{b.instagram}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="on-light section bg-off text-jet">
        <div className="wrap">
          <h2 className="title">Services and prices.</h2>
          <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-2">
            {groups.map(({ c, items }) => (
              <div key={c.id}>
                <h3 className="border-b-2 border-jet pb-3 text-4xl">{c.name}</h3>
                <ul>
                  {items.map((s) => (
                    <li key={s.name} className="flex items-baseline justify-between gap-6 border-b border-jet/20 py-4">
                      <div>
                        <p className="font-bold">{s.name}</p>
                        <p className="text-[0.92rem] text-jet/75">{s.time}{s.note && `. ${s.note}`}</p>
                      </div>
                      <p className="whitespace-nowrap font-display text-3xl font-black leading-none">{priceLabel(s)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <BookLink href={b.booking} className="btn btn-jet">Book with {b.name}</BookLink>
            <p className="max-w-[30rem] text-[0.95rem]">
              Prices checked on {pricesCheckedOn}. SQUIRE shows the final price and open times.
            </p>
          </div>
        </div>
      </section>

      {b.work && b.work.length > 0 && (
        <section className="section bg-charcoal">
          <div className="wrap">
            <h2 className="title">Work by {b.name}.</h2>
            <ul className="mt-12 columns-2 gap-4 lg:columns-3">
              {b.work.map((w) => (
                <li key={w.src} className="mb-4 break-inside-avoid">
                  <Image src={w.src} alt={w.alt} width={800} height={1000} sizes="(min-width: 1024px) 33vw, 50vw" className="h-auto w-full" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <h2 className="text-[clamp(3rem,6vw,5.5rem)]">The rest of the shop.</h2>
          <ul className="no-bar -mx-5 mt-10 flex gap-6 overflow-x-auto px-5 py-3">
            {others.map((o) => (
              <li key={o.slug} className="w-36 shrink-0 text-center sm:w-44">
                <Link href={`/barbers/${o.slug}`} className="group block">
                  <Portrait barber={o} sizes="176px" />
                  <span className="mt-4 block font-display text-2xl font-extrabold uppercase leading-none">{o.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10">
            Not sure who to pick? Call{" "}
            <a href={site.phone.href} className="link font-semibold">{site.phone.display}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
