# Marari Rose Paradise: site blueprint

A snapshot of the demo site as it stands on 30 Dec 2026, so changes can be planned against it. Refer to parts by their ID (G1 to G3, S1 to S9, and P1 to P7 for planned sections) when asking for a change.

**Working on a section:** each section is customised in its own chat session. Start a session by reading this file and the section's entry. Change only that section, then update its entry here so the next session sees the current state.

---

## 1. At a glance

| | |
|---|---|
| Purpose | A demo to pitch to the owner of Marari Rose Paradise Homestay, Kattoor, Alappuzha |
| Shape | One long page, no other routes |
| Main action | Guests send an enquiry over WhatsApp with dates, guests and room filled in |
| Backend | No database. The server makes one call per page view, to Google for the reviews (S9). Nothing is stored |
| Stack | Next.js 16.5.3 (App Router, Cache Components and Partial Prefetching on), React 19.3, Tailwind CSS v4, shadcn/ui `base-nova` style on Base UI, lucide icons, react-day-picker 10, date-fns 4 |
| Build | Prerendered, except the reviews (S9), which stream in on each visit (`next build` passes). Needs a host that runs Next.js on a server, not a static export |
| Run | `npm run dev`, then open http://localhost:3000 |

---

## 2. Page map

In scroll order. IDs are fixed names, not positions: S3 (Rooms) sits above S2 (Places nearby) since 2026-12-30. S5 (Around Marari) was merged into S2 the same day, so its ID is retired. S9 (Reviews) was planned as P3. "Band" is the background colour of the section.

| ID | Part | Anchor | Band | File |
|---|---|---|---|---|
| G1 | Header (sticky) | | Mostly solid, takes the colour of the section beneath | `src/components/site/header.tsx` |
| S1 | Hero | `#top` | Sea mist | `src/components/site/hero.tsx` |
| S3 | Rooms | `#rooms` | Deeper mist (12% palm mixed in) | `src/components/site/rooms.tsx` |
| S2 | Places nearby | `#places` | Palm (deep green band) | `src/components/site/places.tsx` |
| S4 | Staying with us | none | Sea mist | `src/components/site/staying.tsx` |
| S9 | Reviews | `#reviews` | Deeper mist, same as S3 | `src/components/site/reviews.tsx` |
| S6 | Ask about your dates | `#enquire` | Palm (deep green band) | `src/components/site/enquire.tsx`, `enquiry-form.tsx` |
| S7 | Find us | `#find-us` | Sea mist | `src/components/site/find-us.tsx` |
| S8 | Questions | `#questions` | Sea mist, rule on top | `src/components/site/questions.tsx` |
| G2 | Footer | | Palm | `src/components/site/footer.tsx` |
| G3 | Phone action bar | | Sea mist, fixed to bottom | `src/components/site/mobile-bar.tsx` |

The page is assembled in `src/app/page.tsx`, wrapped in `EnquiryProvider` so the Rooms buttons can set the room in the form.

---

## 3. Sections

### G1 Header

```
[Marari Rose Paradise]      Rooms  Places nearby  Find us  Questions  [WhatsApp us]
```

- A mostly solid bar at every scroll position, the top of the page included: 88% sea mist, or 88% palm over the palm bands and footer, blurred. Over those it takes the `dark` class, so its text turns light. The user tried a transparent header and turned it down (2026-12-30).
- **WhatsApp us** is an outline button, so the hero has only one paddy button.
- Wordmark links to the top of the page.
- Nav links show from 1024 px. Below that, a menu button opens a side sheet with the same links in large type, plus **WhatsApp us** and **Call +91 96456 95904** buttons.
- The **WhatsApp us** button shows from 640 px. On phones, the action bar (G3) takes its place.
- The nav has no link to S4 (Staying with us), S9 (Reviews) or S6 (enquiry form). The hero button and the WhatsApp button cover the form.
- Components: `Button`, `Sheet`, `Separator`.

### S1 Hero

```
+----------------------------------------------------------------+
| (header, 88% solid, over the top of the photo)                 |
| Wake up where                                                  |
| the palms                    (open sky)              palms     |
| meet the sea                                     palms palms   |
| Salt breeze in ...                             palms palms     |
| [Ask]  See the rooms       surf     sand      rocks palms      |
+----------------------------------------------------------------+
  Photo runs edge to edge; light mist on the left behind the text
```

- The idea: calm, like early morning on the beach. The photo runs edge to edge, with a light sea mist wash on the left behind the copy.
- Headline: "Wake up where the palms meet the sea".
- Copy: "Salt breeze in the morning, coconut shade by noon. A family homestay on Kerala's quiet Marari coast."
- Decided with the user (2026-12-29): elegant and peaceful, light type. Sell the feeling of the sea and greenery, with no "200 metres" fact here. English only, because most guests are foreigners.
- Actions: **Ask about your dates** (button) goes to S6. **See the rooms** (underlined link) goes to S3.
- Motion: one layer of mist lifts off the photo over 2.6 s on page load. Off with reduced motion.
- Photo: `hero-beach.jpg`, chosen by the user (2026-12-30). A palm-lined beach from above at Varkala, not Kattoor. The file is the top 57% of the original, which keeps a large "Varkala Police" sign and the closest people out of view. A replacement needs open sky or sea on the left and detail on the right.
- Desktop (from 1024 px): fills the screen, between 640 and 1056 px tall.
- Phones and tablets: the photo takes the top 54% of the screen and fades out at its foot, with the headline overlapping the fade.

### S2 Places nearby

Replaced "The walk to the sea" and absorbed S5 "Around Marari" at the user's request (2026-12-30).

```
Places nearby
The sea on one side, the backwaters on the other. Here's where to go, nearest first.

[ Kattoor Beach ]  [ Marari Beach ]   [ Alappuzha Beach ]
[ tall photo,   ]  name, km, text     name, km, text
[ spans 2 rows  ]  [ Backwaters ]     [ Kumarakom ]
name, 200 m, text  name, km, text     name, km, text

[ Fort Kochi, wide 2:1 photo        ] name, km, text
Distances are by road and approximate.
```

| Place | Distance | Photo |
|---|---|---|
| Kattoor Beach | 200 m, on foot | `place-kattoor-beach.jpg` |
| Marari Beach | about 4 km | `place-marari-beach.jpg` |
| Alappuzha Beach | about 9 km | `place-alappuzha-beach.jpg` |
| Alappuzha backwaters | about 11 km | `place-backwaters.jpg` |
| Kumarakom Bird Sanctuary | about 28 km | `place-kumarakom.jpg` |
| Fort Kochi | about 47 km | `place-fort-kochi.jpg` |

- The layout carries the distance: the walkable beach stands tall, the drives fill the block beside it, the day trip runs wide along the bottom.
- The first and last entries in `places` get the tall and wide layouts. The desktop grid is built for six places.
- Tablets (640 to 1023 px): two columns of 4:5 photos. Phones: one column.
- No motion. Data: `places` in `src/lib/site.ts`; photos: `placePhotos` in `src/lib/photos.ts`.

### S3 Rooms

Sits directly below the hero, above S2 (moved at the user's request, 2026-12-30).

Its background is one shade deeper than the hero (`bg-secondary`), because the hero fades into sea mist and on phones the two read as one section (2026-12-30). The hairlines inside are deepened to match.

```
Rooms

[ room photo 3:2, 7 cols ]      Family room          (layout flips for the 2nd room)
                                Sleeps 4
                                ₹2,000 a night
                                summary
                                ─ Air-conditioning
                                ─ Private bathroom
                                ─ Free Wi-Fi
                                ─ Room for a spare mattress
                                [Ask about the family room]
```

| Room | Sleeps | Features | Photo |
|---|---|---|---|
| Family room | 4 | Air-conditioning, private bathroom, free Wi-Fi, room for a spare mattress | `room-family.jpg` |
| Balcony room | 2 | Air-conditioning, private bathroom, free Wi-Fi, private balcony | `room-double.jpg` |

- No intro text: the "Rates start from" statement was removed at the user's request (2026-12-30).
- **Ask about the … room** selects that room in the form (S6), scrolls there and focuses the Dates field.
- Each room shows its own price: Family room ₹2,000 a night, Balcony room ₹1,500 a night. Both are placeholders until the owner confirms (`price` in `rooms`).
- Data: `rooms` in `src/lib/site.ts`.

### S4 Staying with us

```
Staying with us                                          [ meals photo 3:4 ]
 icon A terrace for evening tea     icon Home-cooked Kerala food   caption
 icon Help planning your days       icon Wi-Fi in every room
 icon Free parking                  icon Check-in from 12 pm
```

| Item | Supporting line |
|---|---|
| A terrace for evening tea | Catch the sea breeze once the heat goes out of the day. |
| Home-cooked Kerala food | Breakfast and dinner on request: appam, puttu, fish curry, whatever's fresh. |
| Help planning your days | We can book houseboats, shikara rides and taxis at local prices. |
| Wi-Fi in every room | Fast enough for video calls home. |
| Free parking | Inside the compound, off the road. |
| Check-in from 12 pm | Check-out by 11 am. Ask if you need a little longer. |

- Photo caption: "Appam with curries, the classic Kerala breakfast."
- The list is kept inside the component, not in `site.ts`.

### S9 Reviews

Added at the user's request (2026-12-30). Sits between S4 and S6.

```
What guests say

4.6  (large)                 ──────────────────────────────
***** (stars)                (photo) Author name
37 ratings on Google Maps            ***** 2 months ago
[Read all reviews]           Review text, up to six lines ...
Stayed with us? Write ...    Read on Google Maps   Report
note on order                ────────────────────────────── (up to 5)
```

(The numbers above are only an example.)

- Live from Google's Places API (New): rating, number of ratings and up to five reviews. Five is Google's limit, and Google picks them and their order.
- **Needs a key:** `GOOGLE_PLACES_API_KEY` in `.env.local` and in the host's settings. It stays on the server. As of 2026-12-30 no key is set, so the live call to Google is untested; the layout was checked with dummy data.
- **Demo samples:** with no key set, it shows five invented reviews and a sample rating, at the user's request (2026-12-30). They're labelled as samples in the side note, under the rating and on each review, and never credited to Google. Keep the labels. They live in `src/lib/sample-reviews.ts`: delete it when live reviews are on.
- With a key set but no reviews, or an error at Google, it shows one line and a **Read all reviews** button to the listing, never the samples. Errors go to the server log.
- Cost: every page view, bots included, is one Place Details Enterprise + Atmosphere call. 1,000 a month are free, then $25 per 1,000 (Google's price list, Dec 2026). Set a daily quota in Google Cloud.
- Google's rules, which limit what can change here: don't cache or store reviews (no `"use cache"`, and author photos skip the image optimizer), credit each author with a link, link each review to Google Maps, keep "Google Maps" in its own type style and #1F1F1F, and say how reviews are ordered. The on-page note says none are left out, so don't filter them.
- Reviews in other languages are shown in English and marked "Translated by Google".
- Stars are palm, not paddy, which is unreadable on light bands.
- On desktop the rating stays in view while the reviews scroll. No other motion.
- Data: `src/lib/google-reviews.ts`; the place ID is `googlePlaceId` in `src/lib/site.ts`, worked out from the listing link.

### S6 Ask about your dates (enquiry form)

```
Ask about your dates
Fill this in and WhatsApp opens with your message already written. ...

Dates  [ (cal) Choose check-in and check-out ]     Your message
       Check-in from 12 pm, check-out by 11 am.    +------------------------------+
Guests Adults   [-] 2 [+]                          | Hello Marari Rose Paradise,  |
       Children [-] 0 [+]                          | I'd like to check ...        |
Room   [Family room] [Balcony room] [Not sure yet] | Dates: ...                   |
Your name      [                ]                  +------------------------------+
Anything else? [                ]                  [ Send on WhatsApp ]
                                                   Prefer to talk? Call +91 ...
```

- Dark band. The `dark` class on the section swaps in the palm-band colours (mist text on palm), so the shadcn controls follow automatically. The main button is paddy with palm text.
- Dates: a range calendar in a popover. It shows two months from 768 px and one below that. Past dates are disabled, the stay must be at least one night, and the popover closes once both dates are picked.
- Guests: adults 1 to 8, children 0 to 6.
- Room: single choice. The default is "Not sure yet".
- The message preview updates as the guest types. On desktop it stays in view while the form scrolls.
- **Send on WhatsApp** with no dates chosen shows: "Choose check-in and check-out dates so we can check what's free." With dates, it opens `wa.me/919645695904` in a new tab with the message filled in.
- Message template:

  ```
  Hello Marari Rose Paradise, I'd like to check availability.

  Dates: Sat 26 Dec to Tue 29 Dec 2026 (3 nights)
  Guests: 2 adults, 1 child
  Room: Family room
  Name: Anna            (only if filled in)

  <Anything else text>  (only if filled in)
  ```

- Components: `Field`, `FieldSet`, `Popover`, `Calendar`, `ToggleGroup`, `Input`, `Textarea`, `Button`.

### S7 Find us

```
Find us                                            +--------------------------+
Marari Rose Paradise                               |  Sketch map              |
Korthussery Junction                               |  sea | coast | NH 66 |    |
Kattoor, Alappuzha                                 |  backwaters, pin,        |
Kerala, India                                      |  200 m lane, Marari N,   |
[Get directions] [Open in Google Maps]             |  Alappuzha S             |
                                                   +--------------------------+
From Kochi airport  About 80 km, two hours by taxi ...     Sketch, not to scale ...
By train            Mararikulam station about 4 km ...
By road             Just off NH 66 between Alappuzha and Cherthala ...
```

- **Get directions** opens Google Maps directions to the pin (9.5706202, 76.3059803).
- **Open in Google Maps** opens the listing link you gave me.
- The map is a hand-drawn SVG, not an embedded Google map. Its labels have a halo so the road never cuts through them. The user tried an embedded Google map and turned it down for its looks (2026-12-30).
- Data: `gettingHere` in `src/lib/site.ts`.

### S8 Questions

```
Questions                          ▸ What time is check-in and check-out?
Anything else, just ask.           ▸ Can we swim at Kattoor Beach?
WhatsApp, call or email.           ▸ Do you serve food?
                                   ▸ Is there parking?
                                   ▸ When is the best time to visit?
                                   ▸ Can you help with houseboats and taxis?
```

- Components: `Accordion`.
- Data: `faqs` in `src/lib/site.ts`.

### G2 Footer

```
Marari Rose Paradise (large)          Korthussery Junction        (wa) WhatsApp
                                      Kattoor, Alappuzha          (ph) +91 96456 95904
                                      Kerala, India               (ph) +91 62386 93372
                                                                  (em) mararirose@gmail.com
Rooms  Places nearby  Find us  Questions
───────────────────────────────────────────────
Photos for this preview from Unsplash, by <photographer names>.
```

### G3 Phone action bar

- Shows on screens narrower than 640 px only, fixed to the bottom: **WhatsApp us** (wide) and **Call**.
- The footer has extra bottom padding on phones so the bar doesn't cover it.

---

## 4. Interactions and motion

| What | How it behaves |
|---|---|
| Room buttons (S3) | Select the room in S6, smooth-scroll to it and focus Dates |
| Anchor links | Smooth scroll with 80 px clearance for the sticky header. Instant when reduced motion is on |
| Mobile menu (G1) | Side sheet. It closes when a link is tapped |
| Hero mist (S1) | Lifts once on page load. Off with reduced motion |
| Header (G1) | Swaps to a palm bar with light text over palm bands |
| Hover and focus | Standard shadcn focus rings. No other animation by design |

---

## 5. Design system

### Colours

Three colours, used by the 60-30-10 rule. Every other shade (muted text, borders, input outlines, the map's land, hover fills) is mixed from these three with `color-mix()` in `src/app/globals.css`, so changing a source colour changes the whole site.

| Share | Name | Hex | Token | Job |
|---|---|---|---|---|
| 60% | Sea mist | `#E6F2F1` | `--mist` → `background` | The calm of the sea. Background of every light section except S3 and S9, the header, the phone bar, popovers, and the sea on the map. Text colour on palm bands |
| 30% | Palm | `#123F31` | `--palm` → `foreground` | Kerala greenery. All text and headings on light sections, the S2 and S6 bands, the footer |
| 10% | Paddy | `#A6D464` | `--paddy` → `primary` | Freshness. Only what you act on or look for: every filled button, the S2 distance labels, the map pin, selected dates, the focus ring on palm bands |

Rules for using them:

- Paddy is never text on sea mist (it would be unreadable). On light sections it only appears as a fill, with palm text on it. Paddy text is allowed only on palm.
- Icons and "Sleeps 4" use muted palm, not paddy, so paddy keeps meaning "do something".
- Palm bands use the `dark` class: background becomes palm, text becomes mist, paddy stays the accent.
- On the map, land is palm mixed 12% into mist, and the sea and backwaters are plain sea mist.
- The one colour outside the three is `--destructive` (error red), which only shows on a form error.

Contrast, checked with a script that mixes in OKLab like the browser does:

| Pair | Ratio |
|---|---|
| Palm on sea mist | 10.3:1 |
| Muted palm (78%) on sea mist | 5.8:1 |
| Palm text on paddy (buttons) | 6.9:1 |
| Sea mist on palm | 10.3:1 |
| Muted mist (76%) on palm | 6.5:1 |
| Paddy on palm (S2 labels, focus ring) | 6.9:1 |
| Palm on map land | 8.6:1 |
| Palm on the Rooms band | 8.2:1 |
| Muted palm (78%) on the Rooms band | 4.7:1 |

Paddy against sea mist is only 1.5:1, which is why paddy is never used for text or thin lines on light sections. Buttons are still found by their palm text.

The first two palettes (hibiscus pink, then a nine-colour green-and-sea set) were replaced because they used too many colours.

`#3F7A4A` was considered as the accent and turned down (2026-12-29): it reaches only 2.3:1 against palm, so it would vanish on the places and enquiry bands, and it reads as a lighter palm rather than a separate accent. Paddy stays.

### Type

| Face | Role | Settings |
|---|---|---|
| Ysabeau (variable weight, light humanist sans) | Headings, buttons, labels | `font-display`: weight 320, line height 1.06; set `--display-weight` to override it (hero headline 520, wordmark 650). Lining figures on |
| Source Serif 4 | Paragraphs and captions | `prose-serif`: line height 1.62 |

| Element | Size |
|---|---|
| Hero headline | Fluid, 44 to 80 px |
| Section headings | Fluid, 40 to 68 px |
| Room names | 36 to 48 px |
| Place names (S2) | 32 px |
| Body serif | 17 to 22 px |

### Layout

- Content width is at most 1280 px, with 20 px side padding on phones and 32 px from 640 px.
- 12-column grid from 1024 px. Text is left-aligned throughout.
- Sections have 80 px of vertical padding on phones and 112 px on desktop.
- Photos have square corners. Controls have a 6 px radius.

### Changes made to shadcn components

| Component | Change |
|---|---|
| `button.tsx` | Default size is 36 px tall with 17 px text, `lg` 44 px with 18 px text, `icon-lg` 44 px square |
| `toggle.tsx` | `lg` is 44 px. Pressed state is inverted (dark fill, light text) |
| `input.tsx`, `textarea.tsx` | 44 px tall, 16 px text at every size |
| `label.tsx`, `field.tsx` | Labels and titles at 16 px |

---

## 6. Facts register

### Supplied by the user (30 Dec 2026)

- Phones: +91 96456 95904 (main, used wherever one number shows) and +91 62386 93372 (footer only)
- Email: mararirose@gmail.com (footer and S8)

### From public listings

- Name, address (Korthussery Junction, Kattoor, Alappuzha), map pin
- 200 m to Kattoor Beach
- Family rooms with air-conditioning, private bathrooms and Wi-Fi. Some have a balcony or terrace
- Shared terrace, free parking
- Check-in 12 pm, check-out 11 am
- About ₹1,470 a night

### Guesses to confirm with the owner

Each is marked `CONFIRM` in the code.

| Item | Where |
|---|---|
| Room prices: Family ₹2,000, Balcony ₹1,500 a night | `rooms` |
| Room names, "Sleeps 4" and "Sleeps 2", spare mattress, balcony room | `rooms` |
| Home-cooked breakfast and dinner on request | `faqs`, S4 |
| Booking houseboats, shikaras and taxis | `faqs`, S4 |
| Airport pickup | `gettingHere` |
| WhatsApp is on the first number, +91 96456 95904 | `site.whatsappNumber` |

### Approximate

S2 distances were measured with OpenStreetMap routing from the map pin (30 Dec 2026) and rounded. S7 distances are estimated from map coordinates. Both are labelled "about".

### Not on the site

Live availability, online payment, house rules beyond check-in times, and any Malayalam (removed 2026-12-29: most guests are foreigners).

---

## 7. Photo register

All photos are free under the Unsplash License and stored in `src/assets/photos/`. To swap one, replace the file and keep its name. Next.js generates the blur placeholder and sizes automatically.

| File | Used in | Shows | Photographer | Note |
|---|---|---|---|---|
| `hero-beach.jpg` | S1 | Varkala beach from above | "Clickbyrv" (from the file's metadata) | Supplied by the user. Source and licence not confirmed, so not yet in the footer credits |
| `place-kattoor-beach.jpg` | S2 | Sunset over the sea | Harish Krishna | Tagged Mararikulam on Unsplash |
| `room-family.jpg` | S3 | Bedroom (render) | Spacejoy | Reads as the real room: replace |
| `room-double.jpg` | S3 | Bedroom with AC unit (render) | Thufeil M | Reads as the real room: replace |
| `meals.jpg` | S4 | Appam with curries | Zoshua Colah | |
| `place-marari-beach.jpg` | S2 | Marari Beach umbrellas | Noufal PV | Really Marari Beach |
| `place-alappuzha-beach.jpg` | S2 | Old pier posts at dusk | Sandip Jana | Tagged Alleppey on Unsplash |
| `place-kumarakom.jpg` | S2 | Cormorants on a branch | Kunal Kalra | Taken in the Alleppey backwaters, not at the sanctuary |
| `place-fort-kochi.jpg` | S2 | Chinese fishing net | gaurav kumar | Really Fort Kochi |
| `place-backwaters.jpg` | S2 | Alappuzha houseboat | Abhishek Prasad | |

---

## 8. File map

```
src/
  app/
    layout.tsx         Fonts, metadata, theme colour, skip link
    page.tsx           Section order
    globals.css        Colours, type utilities, hero mist animation
    favicon.ico        Still the Next.js default
  assets/photos/       The 10 photos above
  components/
    icons/whatsapp.tsx WhatsApp glyph (lucide has no brand icons)
    site/              One file per section, plus:
      enquiry-context.tsx  Shared room choice, "Ask about this room" button
      enquiry-form.tsx     Form, message builder, WhatsApp hand-off
    ui/                shadcn components (resized as noted in section 5)
  lib/
    google-reviews.ts  Live rating and reviews from Google (server only)
    sample-reviews.ts  Invented reviews for the demo, used when no key is set
    site.ts            All facts and copy lists: contact, rooms, places, FAQ, credits
    photos.ts          Photo imports
    utils.ts           cn() helper
```

---

## 9. Known gaps

- **Photos:** the two that read as the property itself (both rooms) are stock.
- **Favicon:** still the Next.js default. There's no social sharing image either.
- **Reviews:** S9 shows labelled sample reviews until an API key is added. Check with the owner that they're happy to show them.
- **Search:** no structured data (schema.org `LodgingBusiness`), sitemap or robots file.
- **README:** still the create-next-app boilerplate.

---

## 10. Planned sections (not built yet)

These came out of reviewing what a homestay site needs (29 Dec 2026). P3 (Guest reviews) is now built as S9. As of that date the owner hasn't supplied any of the content they need. If one is built before then, it uses clearly marked placeholders, never invented facts or reviews.

| ID | Section | Priority | What it needs from the owner |
|---|---|---|---|
| P1 | Meet your host | Must have | Host names, a photo, a few lines about the family, languages spoken |
| P2 | Photo gallery: outside, garden, terrace, bathrooms, shared spaces | Must have | Real photos (stock would mislead) |
| P4 | House rules and policies: check-in and out, ID, Form C for foreign guests, cancellation, payment, children, smoking and alcohol, quiet hours, who's welcome | Must have | Their actual policies |
| P5 | Experiences the host arranges: canoe trip, cooking lesson, fishing, Ayurveda | Worth adding | Which experiences they offer, and prices |
| P6 | Seasons and offers: monsoon rates, long stays, festivals | Worth adding | Any offers they run |
| P7 | Trust badges: Kerala Tourism approval, Google or Agoda ratings with links | Worth adding | Approval certificate, listing links |

Existing sections that need more:

| ID | Gap |
|---|---|
| S3 Rooms | Real prices (current ones are placeholders), bed types or bathroom photos |
| S4 Staying with us | Food is two lines. It could become its own section |

Skipped on purpose: online payment, live availability calendar, blog, newsletter, Instagram feed, chatbot.

### Suggested page order

1. S1 Hero
2. S3 Rooms
3. S2 Places nearby
4. P1 Meet your host
5. P2 Gallery
6. S4 Staying with us and food
7. P5 Experiences
8. S9 Reviews
9. P4 Rules and policies
10. S6 Enquiry form
11. S7 Find us
12. S8 Questions
13. G2 Footer
