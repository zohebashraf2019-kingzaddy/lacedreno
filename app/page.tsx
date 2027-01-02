import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { BookLink } from "@/components/BookLink";
import { CelebrationVideo, CostumeReel } from "@/components/Culture";
import { Gallery } from "@/components/Gallery";
import { HeroTitle } from "@/components/HeroTitle";
import { HeroVideos } from "@/components/HeroVideos";
import { InstagramIcon } from "@/components/Icons";
import { Portrait } from "@/components/Portrait";
import { Reviews } from "@/components/Reviews";
import { ServiceMenu } from "@/components/ServiceMenu";
import { ContactBlock, VisitDetails } from "@/components/Visit";
import { JsonLd } from "@/components/JsonLd";
import { faqJsonLd, homeTitle, pageMeta } from "@/lib/seo";
import { barbers, faqs, lowestPrice, pricesCheckedOn, site } from "@/lib/site";

export const metadata = pageMeta(homeTitle, site.description, "/");

const marquee = ["Precision cuts", "Clean fades", "Reno Nevada", "Est. 2024", "Get laced"];

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      {/* Hero */}
      <section className="relative flex min-h-svh flex-col justify-end overflow-hidden pb-24 pt-28 lg:pb-9">
        <HeroVideos />
        <div className="wrap relative z-10">
          <p className="mb-5 font-display text-xl font-bold uppercase leading-none text-sage sm:text-2xl">
            Reno, Nevada • Est. 2024
          </p>
          <div className="w-full lg:max-w-[150svh]">
            <HeroTitle />
          </div>
          <div className="mt-9 grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div>
              <p className="max-w-[34rem] text-[1.05rem]">
                Precision cuts. Clean fades. Unmatched attention to detail. Discover a modern grooming experience
                designed around your style at LACED Reno.
              </p>
              <a
                href={site.links.reviews}
                target="_blank"
                rel="noopener"
                className="mt-4 inline-flex flex-wrap items-center gap-x-2.5 font-semibold"
              >
                <span className="flex text-sage" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((n) => <Star key={n} size={17} fill="currentColor" strokeWidth={0} />)}
                </span>
                <span className="link">{site.rating.score} on Google, {site.rating.count} reviews</span>
              </a>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <BookLink>Book your appointment</BookLink>
              <a href="#gallery" className="btn btn-line">Explore our work</a>
            </div>
          </div>
        </div>
        <span aria-hidden="true" className="absolute bottom-0 left-1/2 z-10 h-7 w-0.5 overflow-hidden max-lg:hidden">
          <span className="scroll-cue block size-full bg-sage" />
        </span>
      </section>

      {/* Marquee */}
      <div className="marquee-wrap overflow-hidden bg-sage py-4 text-jet">
        <p className="sr-only">{marquee.join(", ")}</p>
        <div className="marquee flex w-max" aria-hidden="true">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0">
              {[...marquee, ...marquee].map((m, i) => (
                <span key={i} className="flex items-center font-display text-3xl font-black uppercase leading-none sm:text-4xl">
                  {m}
                  <svg viewBox="0 0 60 20" className="mx-6 w-14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                    <path d="M2 10C14 -4 22 -2 30 10S46 24 58 10" />
                  </svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Story */}
      <section id="story" className="section">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative pb-[18%]">
            <div className="unmask relative mr-[16%] aspect-[4/5] overflow-hidden bg-charcoal">
              <Image src="/images/shop/in-the-chair.jpg" alt="A LACED barber focused on a client's cut" fill sizes="(min-width: 1024px) 42vw, 84vw" className="drift object-cover object-[62%_50%] grayscale" />
            </div>
            <div className="unmask absolute bottom-0 right-0 aspect-[3/4] w-[44%] overflow-hidden border-8 border-jet bg-charcoal">
              <Image src="/images/shop/chairs-left.jpg" alt="Chrome barber chairs along the mirrors at LACED" fill sizes="(min-width: 1024px) 22vw, 44vw" className="object-cover" />
            </div>
          </div>
          <div className="self-center">
            <p className="label">The LACED experience</p>
            <h2 className="mt-5 text-[clamp(3.25rem,6.6vw,6.4rem)]">More than a haircut. It&apos;s how you show up.</h2>
            <div className="mt-8 max-w-[34rem] space-y-5 text-lg">
              <p>
                Established in 2024, LACED brings a modern approach to barbering in Reno, Nevada. From crisp fades and
                sharp lines to personalized grooming, our focus is on precision, craftsmanship and helping every client
                leave feeling confident.
              </p>
              <p>
                Whether you&apos;re maintaining your signature look or ready for something new, discover a barbershop
                experience built around your individual style.
              </p>
            </div>
            <ul className="mt-9 flex max-w-[34rem] flex-wrap gap-x-6 gap-y-2 font-display text-3xl font-extrabold uppercase leading-none text-sage">
              {["Precision", "Craftsmanship", "Individuality", "Confidence", "Community"].map((v) => <li key={v}>{v}</li>)}
            </ul>
            <BookLink className="btn btn-sage mt-10" />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="on-light section bg-off text-jet">
        <div className="wrap">
          <p className="label">The service menu</p>
          <h2 className="title mt-5">Precision in every detail.</h2>
          <p className="mt-6 max-w-[36rem] text-lg">Pick a service to see who does it, how long it takes and what it costs.</p>
          <ServiceMenu />
          <p className="mt-10 max-w-[44rem] text-[0.95rem]">
            Prices checked on {pricesCheckedOn}. Barbers set their own, so{" "}
            <a href={site.links.booking} target="_blank" rel="noopener" className="link font-semibold">view pricing &amp; availability on SQUIRE</a>{" "}
            for the final word.
          </p>
        </div>
      </section>

      {/* Barbers */}
      <section id="barbers" className="section">
        <div className="wrap">
          <p className="label">The talent behind the chair</p>
          <h2 className="title mt-5">Meet your next barber.</h2>
          <ul className="mt-14 flex flex-wrap justify-center gap-x-4 gap-y-12 sm:gap-x-8 lg:gap-x-10">
            {barbers.map((b) => (
              <li key={b.slug} className="w-[calc(50%-0.5rem)] text-center sm:w-[calc(33.33%-1.4rem)] lg:w-[calc(25%-2rem)]">
                <Link href={`/barbers/${b.slug}`} className="group block">
                  <Portrait barber={b} sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw" />
                  <h3 className="mt-5 text-[clamp(1.9rem,3vw,2.75rem)]">{b.name}</h3>
                  <p className="mt-2">From ${lowestPrice(b)}</p>
                  <span className="link mt-2 inline-block font-semibold text-sage">See profile</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="section bg-charcoal">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="label">The work speaks</p>
              <h2 className="title mt-5">Fresh cuts.<br />Real confidence.</h2>
            </div>
            <a href={site.links.instagram} target="_blank" rel="noopener" className="btn btn-line">
              <InstagramIcon /> Follow {site.links.instagramHandle}
            </a>
          </div>
          <Gallery preview />
          <div className="mt-10 text-center">
            <Link href="/gallery" className="btn btn-sage">Click here to see more</Link>
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="section">
        <div className="wrap">
          <p className="label">The culture</p>
          <h2 className="title mt-5">Built different.<br />Rooted in Reno.</h2>
          <div className="mt-14 grid items-end gap-10 lg:grid-cols-[minmax(0,2.6fr)_minmax(0,1fr)] lg:gap-12">
            <CelebrationVideo />
            <div className="max-lg:max-w-sm"><CostumeReel /></div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="on-light section overflow-x-clip bg-sage text-jet">
        <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
          <div>
            <p className="label !text-jet">The community speaks</p>
            <h2 className="mt-5 text-[clamp(3.25rem,6vw,5.75rem)]">Reno trusts LACED.</h2>
            <p className="mt-8 text-lg">
              <strong className="font-display text-5xl font-black">{site.rating.score.toFixed(1)} / 5.0</strong>
              <br />
              Based on {site.rating.count} Google reviews
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.links.reviews} target="_blank" rel="noopener" className="btn btn-jet">Read Google reviews</a>
              <a href={site.links.reviews} target="_blank" rel="noopener" className="btn btn-line">Leave a review</a>
            </div>
          </div>
          <div className="self-center"><Reviews /></div>
        </div>
      </section>

      {/* Booking */}
      <section id="book" className="on-light section bg-white text-jet">
        <div className="wrap">
          <h2 className="title">Your next fresh cut starts here.</h2>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
            <p className="max-w-[34rem] text-lg">
              Skip the wait. Find your barber, choose your service and secure your next appointment online.
            </p>
            <BookLink className="btn btn-jet" />
          </div>
          {/* SQUIRE asks for the barber first, then the service. */}
          <ol className="mt-14 grid gap-8 border-t-2 border-jet pt-8 md:grid-cols-3">
            {[
              ["Select your barber", "Open a profile, or pick from the full list on SQUIRE."],
              ["Choose your service", "Every price and time is listed before you commit."],
              ["Book your appointment", "Take an open slot. SQUIRE handles the rest."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-5">
                <span className="font-display text-7xl font-black leading-[0.8] text-sage-ink" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3 className="text-3xl">{t}</h3>
                  <p className="mt-2">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="section">
        <div className="wrap">
          <p className="label">Find us in Reno</p>
          <h2 className="title mt-5">Your chair is waiting.</h2>
          <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
            <div>
              <VisitDetails />
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={site.links.directions} target="_blank" rel="noopener" className="btn btn-sage">Get directions</a>
                <a href={site.phone.href} className="btn btn-line">Call us</a>
                <BookLink className="btn btn-line" />
              </div>
            </div>
            <iframe
              src={site.links.mapEmbed}
              title="Map showing LACED at 2317 Kietzke Lane, Reno"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[26rem] w-full border-0 bg-charcoal grayscale lg:h-full lg:min-h-[30rem]"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Contact + FAQ */}
      <section id="contact" className="on-light section bg-off text-jet">
        <div className="wrap grid gap-20 lg:grid-cols-2 lg:gap-24">
          <div className="relative">
            <h2 className="text-[clamp(3.25rem,6vw,5.75rem)]">Let&apos;s get in touch.</h2>
            <p className="mb-9 mt-6 max-w-[34rem] text-lg">
              Have a question about our services, appointments or the LACED experience? Reach out to our team.
            </p>
            <ContactBlock />
          </div>
          <div>
            <h2 className="text-[clamp(3.25rem,6vw,5.75rem)]">Common questions.</h2>
            <div className="mt-10 border-t-2 border-jet">
              {faqs.map((f) => (
                <details key={f.q} name="faq" className="group border-b border-jet/25">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden="true" className="relative size-4 shrink-0 before:absolute before:inset-x-0 before:top-[7px] before:h-0.5 before:bg-jet after:absolute after:inset-y-0 after:left-[7px] after:w-0.5 after:bg-jet after:transition-transform group-open:after:scale-y-0" />
                  </summary>
                  <p className="max-w-[36rem] pb-6">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="grain relative overflow-hidden py-[clamp(7rem,16vw,14rem)]">
        <Image src="/images/gallery/locs-fade.jpg" alt="" fill sizes="100vw" className="object-cover object-[50%_32%]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(10_10_10/.94),rgb(10_10_10/.72)_55%,rgb(10_10_10/.35))]" />
        <div className="wrap relative z-10">
          <h2 className="text-[clamp(4rem,12vw,11rem)]">Look sharp.<br />Feel confident.<br />Get laced.</h2>
          <p className="mt-8 max-w-[34rem] text-lg">
            Your style deserves attention to detail. Experience LACED Reno and book your next appointment today.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <BookLink>Book now</BookLink>
            <a href={site.links.directions} target="_blank" rel="noopener" className="btn btn-line">Get directions</a>
          </div>
        </div>
      </section>
    </>
  );
}
