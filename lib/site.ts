/**
 * Everything the shop might want to change lives in this file:
 * contact details, booking links, barbers, prices, hours, gallery, reviews and FAQs.
 */

const SQUIRE = "https://getsquire.com/booking/book/laced-reno";
const barberBooking = (squireSlug: string) => `${SQUIRE}/barber/${squireSlug}/services`;

export const site = {
  name: "LACED",
  legalName: "LACED LLC",
  established: 2024,
  slogan: "Get Laced. Stay Sharp.",
  description:
    "Experience precision haircuts, clean fades and professional grooming at LACED Reno. Visit us on Kietzke Lane and book your next appointment online.",
  address: {
    street: "2317 Kietzke Lane",
    city: "Reno",
    state: "NV",
    zip: "89502",
    country: "United States",
    center: "Franktown Corners",
  },
  phone: { display: "(775) 531-5922", href: "tel:+17755315922", e164: "+1-775-531-5922" },
  links: {
    booking: SQUIRE,
    instagram: "https://www.instagram.com/laced_reno/",
    instagramHandle: "@laced_reno",
    reviews: "https://share.google/Pln56989AgEl7tnDo",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=LACED%2C+2317+Kietzke+Ln%2C+Reno%2C+NV+89502",
    mapEmbed:
      "https://www.google.com/maps?q=LACED%2C+2317+Kietzke+Ln%2C+Reno%2C+NV+89502&z=15&output=embed",
  },
  youtubeId: "hJgrx2NanrA",
  /** Not live. Update by hand when the Google numbers change. */
  rating: { score: 4.8, count: 103 },
  /**
   * Weekly hours, once the shop confirms them, e.g. [{ days: "Monday to Friday", hours: "9 AM – 7 PM" }].
   * While this is empty the site points people to live SQUIRE times and the phone.
   */
  hours: [] as { days: string; hours: string }[],
  developer: { name: "Nexora Digital LLC", url: "https://www.nexoradigital.live/" },
};

export const nav = [
  { label: "Our Story", href: "/#story" },
  { label: "Services", href: "/#services" },
  { label: "Our Barbers", href: "/#barbers" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Visit Us", href: "/#visit" },
  { label: "Contact", href: "/contact" },
];

/* ---------------------------------- Services --------------------------------- */

export const categories = [
  {
    id: "haircuts",
    name: "Haircuts",
    blurb: "Fades, tapers and full cuts, finished with a clean lineup.",
    image: "/images/gallery/clipper-fade.jpg",
    alt: "Clippers blending a skin fade above a client's ear",
  },
  {
    id: "cut-beard",
    name: "Haircut + beard",
    blurb: "Cut and beard shaped together in one sitting.",
    image: "/images/gallery/beard-lineup.jpg",
    alt: "Client in a gold cape with a sharp hairline and shaped beard",
  },
  {
    id: "beard",
    name: "Beard only",
    blurb: "Shape and edge between haircuts.",
    image: "/images/gallery/waves-beard.jpg",
    alt: "Client with waves and a full, sharply edged beard",
  },
  {
    id: "kids",
    name: "Kids",
    blurb: "Kids' cuts, with designs if they want one.",
    image: "/images/gallery/hair-design.jpg",
    alt: "Barber carving a curved line design into the side of a client's hair",
  },
  {
    id: "braids",
    name: "Braids + twists",
    blurb: "Braids, box braids and twists. Final price depends on style and size.",
    image: "/images/gallery/feed-in-braids.jpg",
    alt: "Black and blue braids meeting at a center part",
  },
  {
    id: "styling",
    name: "Styling + color",
    blurb: "Women's cuts, treatments and color.",
    image: "/images/gallery/twist-fade.jpg",
    alt: "Client with short twists and a tight fade in a red cape",
  },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export type Service = {
  name: string;
  category: CategoryId;
  /** US dollars, as listed on SQUIRE. */
  price: number;
  time: string;
  /** True when SQUIRE says the price varies: shown as "From $70". */
  from?: boolean;
  note?: string;
};

/* ---------------------------------- Barbers ---------------------------------- */

export type Barber = {
  slug: string;
  name: string;
  booking: string;
  instagram?: string;
  /** Square portrait in /public/images/barbers. Without one, the initial is shown. */
  photo?: string;
  photoAlt?: string;
  /** Only add a bio the barber has approved. */
  bio?: string;
  policy?: string;
  /** Optional photos of this barber's own work, shown on the profile page. */
  work?: { src: string; alt: string }[];
  services: Service[];
};

/** Names, prices and times copied from the shop's SQUIRE menu on December 24, 2026. */
export const pricesCheckedOn = "December 24, 2026";

export const barbers: Barber[] = [
  {
    slug: "myster-smith",
    name: "Myster Smith",
    booking: barberBooking("myster-smith-1"),
    instagram: "myster_thebarber",
    photo: "/images/barbers/myster-smith.jpg",
    photoAlt: "Myster Smith lining up a client's beard with a trimmer",
    policy: "No-call, no-shows will be charged.",
    services: [
      { name: "Haircut", category: "haircuts", price: 70, time: "1 hr" },
      { name: "Haircut + beard", category: "cut-beard", price: 80, time: "1 hr" },
    ],
  },
  {
    slug: "willie-beamin",
    name: "Willie Beamin",
    booking: barberBooking("willie-beamin"),
    instagram: "willie_beamin8",
    photo: "/images/barbers/willie-beamin.jpg",
    photoAlt: "Willie Beamin at the wheel of his car",
    services: [
      { name: "Haircut", category: "haircuts", price: 50, time: "45 min" },
      { name: "Haircut + beard", category: "cut-beard", price: 65, time: "1 hr 15 min" },
      { name: "Kids' haircut", category: "kids", price: 40, time: "45 min", note: "Ages 6 and up" },
      { name: "Kids' haircut + design", category: "kids", price: 65, time: "1 hr", note: "Ages 4–15" },
    ],
  },
  {
    slug: "patty",
    name: "Patty",
    booking: barberBooking("patty-13"),
    instagram: "patsstyles_",
    photo: "/images/barbers/patty.jpg",
    photoAlt: "Portrait of Patty",
    services: [
      { name: "Men's haircut", category: "haircuts", price: 40, time: "1 hr 15 min" },
      { name: "Boys' haircut", category: "kids", price: 30, time: "1 hr" },
      { name: "Girls' haircut", category: "kids", price: 40, time: "1 hr" },
      { name: "Men's braids", category: "braids", price: 70, time: "2 hr", from: true },
      { name: "Women's braids", category: "braids", price: 70, time: "2 hr", from: true, note: "No feed-in" },
      { name: "Women's feed-in braids", category: "braids", price: 90, time: "3 hr", from: true },
      { name: "Boho / box braids", category: "braids", price: 220, time: "5 hr", from: true },
      { name: "Kids' braids", category: "braids", price: 40, time: "2 hr", from: true },
      { name: "Kids' box / boho braids", category: "braids", price: 130, time: "4 hr", from: true },
      { name: "Starter twists", category: "braids", price: 80, time: "2 hr", from: true },
      { name: "Flat twists", category: "braids", price: 80, time: "2 hr", from: true },
      { name: "Women's haircut", category: "styling", price: 50, time: "1 hr" },
      { name: "Hairstyling", category: "styling", price: 45, time: "1 hr" },
      { name: "Hair treatment", category: "styling", price: 50, time: "1 hr" },
      { name: "All-over color", category: "styling", price: 110, time: "3 hr", note: "Returning clients only" },
      { name: "Toner", category: "styling", price: 35, time: "1 hr", note: "Returning clients only" },
      { name: "Consultation", category: "styling", price: 20, time: "1 hr" },
    ],
  },
  {
    slug: "rell",
    name: "Rell C.",
    booking: barberBooking("rell-cutrer"),
    instagram: "rellstayblurry",
    services: [
      { name: "Men's haircut", category: "haircuts", price: 45, time: "1 hr" },
      { name: "Full service cut", category: "haircuts", price: 55, time: "1 hr" },
      { name: "Beard service", category: "beard", price: 25, time: "30 min" },
      { name: "Kids' cut", category: "kids", price: 35, time: "1 hr", note: "Ages 6 and up" },
    ],
  },
  {
    slug: "bray",
    name: "Bray",
    booking: barberBooking("bray-89"),
    photo: "/images/barbers/bray.jpg",
    photoAlt: "Bray cutting a client's hair beside a ring light",
    services: [
      { name: "Haircut", category: "haircuts", price: 50, time: "45 min" },
      { name: "Haircut + beard", category: "cut-beard", price: 55, time: "1 hr" },
      { name: "Kids' haircut", category: "kids", price: 40, time: "45 min", note: "Ages 6 and up" },
    ],
  },
  {
    slug: "ivan",
    name: "Ivan",
    booking: barberBooking("ivan-240"),
    services: [
      { name: "Haircut", category: "haircuts", price: 50, time: "45 min" },
      { name: "Haircut + beard", category: "cut-beard", price: 65, time: "1 hr 15 min" },
      { name: "Kids' haircut", category: "kids", price: 40, time: "45 min", note: "Ages 6 and up" },
    ],
  },
  {
    slug: "vale",
    name: "Vale",
    booking: barberBooking("vale-147"),
    services: [
      { name: "Haircut", category: "haircuts", price: 50, time: "1 hr" },
      { name: "Haircut + beard", category: "cut-beard", price: 60, time: "1 hr" },
      { name: "Beard only", category: "beard", price: 30, time: "1 hr" },
      { name: "Kids' haircut", category: "kids", price: 40, time: "1 hr" },
    ],
  },
];

export const lowestPrice = (b: Barber) => Math.min(...b.services.map((s) => s.price));
export const priceLabel = (s: Service) => (s.from ? `From $${s.price}` : `$${s.price}`);

/* ---------------------------------- Gallery ---------------------------------- */

export const galleryFilters = ["All", "Fades + lineups", "Beards", "Braids + twists", "Designs", "In the shop"] as const;
export type GalleryFilter = (typeof galleryFilters)[number];

export type GalleryItem = {
  src: string;
  width: number;
  height: number;
  alt: string;
  tags: GalleryFilter[];
  /** Set to play a clip in the lightbox; src is then its still. */
  video?: string;
};

/** Newest first. The homepage shows the first video and the first six photos; /gallery shows everything. */
export const gallery: GalleryItem[] = [
  { src: "/images/gallery/reel-clipper-fade.jpg", width: 1280, height: 720, alt: "Barber blending a skin fade with clippers", tags: ["Fades + lineups", "In the shop"], video: "/video/reel-clipper-fade.mp4" },
  { src: "/images/gallery/waves-gold-clipper.jpg", width: 1165, height: 1264, alt: "Waves with a square lineup, gold clippers finishing the fade", tags: ["Fades + lineups", "Beards"] },
  { src: "/images/gallery/lineup-part-design.jpg", width: 1290, height: 1270, alt: "Sharp corner lineup with a shaved part and a skin fade", tags: ["Fades + lineups", "Designs"] },
  { src: "/images/gallery/waves-taper-bw.jpg", width: 1290, height: 1278, alt: "Black and white close-up of waves, a crisp lineup and a taper", tags: ["Fades + lineups"] },
  { src: "/images/gallery/skin-fade-closeup.jpg", width: 1290, height: 1329, alt: "Close-up of a smooth skin fade above the ear", tags: ["Fades + lineups"] },
  { src: "/images/gallery/hair-design.jpg", width: 858, height: 1156, alt: "Barber carving a curved line design with clippers", tags: ["Designs"] },
  { src: "/images/gallery/reel-fade.jpg", width: 720, height: 1280, alt: "Finished low taper with a crisp lineup, seen from the side", tags: ["Fades + lineups"], video: "/video/reel-fade.mp4" },
  { src: "/images/gallery/locs-fade.jpg", width: 834, height: 1104, alt: "Client with clipped-up locs and a sharp temple lineup", tags: ["Fades + lineups", "Braids + twists"] },
  { src: "/images/gallery/clipper-fade.jpg", width: 926, height: 1154, alt: "Clippers finishing a skin fade above the ear", tags: ["Fades + lineups"] },
  { src: "/images/gallery/feed-in-braids.jpg", width: 916, height: 1104, alt: "Black and blue braids meeting at a center part", tags: ["Braids + twists"] },
  { src: "/images/gallery/waves-beard.jpg", width: 804, height: 1036, alt: "Waves with a square lineup and a full, edged beard", tags: ["Fades + lineups", "Beards"] },
  { src: "/images/gallery/reel-shop-day.jpg", width: 720, height: 1280, alt: "Barbers working side by side on the shop floor", tags: ["In the shop"], video: "/video/reel-shop-day.mp4" },
  { src: "/images/gallery/braids-lineup.jpg", width: 804, height: 1104, alt: "Braids with a precise square lineup, seen from the front", tags: ["Braids + twists", "Fades + lineups"] },
  { src: "/images/gallery/beard-lineup.jpg", width: 806, height: 1130, alt: "Client in a gold cape with a sharp hairline and shaped beard", tags: ["Beards", "Fades + lineups"] },
  { src: "/images/gallery/twist-fade.jpg", width: 720, height: 1280, alt: "Short twists over a tight fade", tags: ["Braids + twists", "Fades + lineups"] },
  { src: "/images/gallery/taper-mustache.jpg", width: 720, height: 1280, alt: "Swept-back taper on a client with a mustache", tags: ["Fades + lineups"] },
  { src: "/images/shop/chairs-right.jpg", width: 881, height: 1033, alt: "Row of chrome barber chairs and mirrors inside LACED", tags: ["In the shop"] },
];

export const galleryPreview: GalleryItem[] = [
  ...gallery.filter((g) => g.video).slice(0, 1),
  ...gallery.filter((g) => !g.video).slice(0, 6),
];

/* ---------------------------------- Reviews ---------------------------------- */

/** Word for word from Google. Add only real reviews. */
export const reviews = [
  "Best cut i ever had friendly service great atmosphere highly recommend 👌",
  "Booking was very easy and gave options and pricing in one place.",
  "I was panic and rushed to Laced because it's nearby my favorite Pho place.",
];

/* ------------------------------------ FAQ ------------------------------------ */

export const faqs = [
  {
    q: "How do I book an appointment?",
    a: "Tap any Book button. You'll go to SQUIRE, our booking page, where you pick a barber, a service and a time.",
  },
  {
    q: "Do you accept walk-ins?",
    a: "Yes. Booking ahead is the way to be sure of a specific barber and time.",
  },
  {
    q: "Can I choose my barber?",
    a: "Yes. Every barber has a profile on this site with their own booking link.",
  },
  {
    q: "Where is LACED?",
    a: "2317 Kietzke Lane, Reno, NV 89502, in the Franktown Corners shopping center.",
  },
  {
    q: "Do you cut kids' hair?",
    a: "Yes. Several barbers list kids' cuts, many for ages 6 and up. Check the Kids tab in our services for ages and prices.",
  },
  {
    q: "Where can I see prices?",
    a: "Our services section lists every barber's prices. SQUIRE shows the final price, open times and booking policies.",
  },
  {
    q: "How do I reach the shop?",
    a: "Call (775) 531-5922, message @laced_reno on Instagram, or use the contact form.",
  },
];

export const inquiryTypes = [
  "General Inquiry",
  "Service Question",
  "Appointment Question",
  "Business Collaboration",
  "Other",
] as const;
