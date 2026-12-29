# LACED Reno

Website for LACED LLC, 2317 Kietzke Lane, Reno, NV. Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion and Lucide icons. Built by Nexora Digital LLC.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

Needs Node 20.9 or newer.

## Put it on Vercel

1. In Vercel, choose **Add New > Project** and import `lacedreno`.
2. Keep the detected settings (Next.js) and deploy.
3. Add the environment variables below, then redeploy.

| Variable | What it does |
| --- | --- |
| `RESEND_API_KEY` | Key from resend.com that sends contact form messages |
| `CONTACT_TO_EMAIL` | Inbox that receives them. Separate several with commas |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend. The default sender only delivers to your own Resend account email |
| `NEXT_PUBLIC_SITE_URL` | `https://www.lacedreno.com` at launch |

Until the first two are set, the form says it is a demonstration and never shows a false "sent" message.

**Search engines:** the site asks Google not to index it until `NEXT_PUBLIC_SITE_URL` is on `lacedreno.com`, so the demo can't compete with the shop's current site.

## Update content

Nearly everything is in **`lib/site.ts`**: phone, links, barbers, prices, hours, gallery, reviews and FAQs.

- **Barber photo:** save a square image in `public/images/barbers/`, then set `photo` and `photoAlt`. Without one, their initial shows.
- **Barber bio, Instagram or work photos:** set `bio`, `instagram` or `work` on that barber.
- **New barber:** copy an entry in `barbers`. The profile page, price menu and sitemap update themselves. The booking slug is the part after `/barber/` in their SQUIRE link.
- **Hours:** fill `hours`. The "times vary" note is then replaced.
- **Gallery:** add the image to `public/images/gallery/` and an entry in `gallery` with its real width and height. Newest goes first: the homepage shows the first video and first six photos, and `/gallery` shows everything.
- **Google rating:** edit `rating`. It is not live.

## Where things are

```
app/                pages, contact API, sitemap, robots, fonts
components/         header, hero, service menu, gallery, form, footer
lib/site.ts         all business content
lib/contact.ts      form rules shared by browser and server
public/images/      brand, barbers, gallery, shop
public/video/       hero loops and reels
```

## Before launch

- [ ] Owner approves copy, photos, the clients shown in them, privacy policy, terms and developer credit
- [ ] Prices and barber list match SQUIRE (copied December 24, 2026)
- [ ] Contact form: send a real message and confirm it arrives
- [ ] Tap every Book, Call and Directions button on a real iPhone and Android phone
- [ ] Celebration video, costume reel and map load on the live address
- [ ] Set `NEXT_PUBLIC_SITE_URL`, connect the domain, submit `/sitemap.xml` in Google Search Console
- [ ] Run Lighthouse on the live site
- [ ] Optional: add a Vercel Firewall rate limit on `/api/contact`. The built-in limit is per server instance

## Still needed from the shop

- Original logo file. The current SVGs were traced from a screenshot
- Photos of Rell, Ivan and Vale, and larger originals for Patty and Bray
- Instagram handles for Bray, Ivan and Vale
- Barber bios and preferred full names
- Weekly hours
- Email address for contact messages
- Original photos and videos of the shop, including the exterior
