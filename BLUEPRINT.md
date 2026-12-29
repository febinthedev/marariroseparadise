# Marari Rose Paradise: site blueprint

A snapshot of the demo site as it stands on 29 Dec 2026, so changes can be planned against it. Refer to parts by their ID (G1 to G3, S1 to S8, and P1 to P7 for planned sections) when asking for a change.

None of this work is committed yet. Git has only the "Initial commit from Create Next App".

**Working on a section:** each section is customised in its own chat session. Start a session by reading this file and the section's entry. Change only that section, then update its entry here so the next session sees the current state.

---

## 1. At a glance

| | |
|---|---|
| Purpose | A demo to pitch to the owner of Marari Rose Paradise Homestay, Kattoor, Alappuzha |
| Shape | One long page, no other routes |
| Main action | Guests send an enquiry over WhatsApp with dates, guests and room filled in |
| Backend | None. Nothing is stored or sent by the site itself |
| Stack | Next.js 16.5.3 (App Router, Cache Components and Partial Prefetching on), React 19.3, Tailwind CSS v4, shadcn/ui `base-nova` style on Base UI, lucide icons, react-day-picker 10, date-fns 4 |
| Build | Prerendered as a fully static page (`next build` passes) |
| Run | `npm run dev`, then open http://localhost:3000 |

---

## 2. Page map

In scroll order. "Band" is the background colour of the section.

| ID | Part | Anchor | Band | File |
|---|---|---|---|---|
| G1 | Header (sticky) | | Limewash, translucent | `src/components/site/header.tsx` |
| S1 | Hero | `#top` | Limewash | `src/components/site/hero.tsx` |
| S2 | The walk to the sea | `#walk` | Mint | `src/components/site/walk.tsx` |
| S3 | Rooms | `#rooms` | Limewash | `src/components/site/rooms.tsx` |
| S4 | Staying with us | none | Limewash, rule on top | `src/components/site/staying.tsx` |
| S5 | Around Marari | `#around` | Mint | `src/components/site/around.tsx` |
| S6 | Ask about your dates | `#enquire` | Backwater green | `src/components/site/enquire.tsx`, `enquiry-form.tsx` |
| S7 | Find us | `#find-us` | Limewash | `src/components/site/find-us.tsx` |
| S8 | Questions | `#questions` | Limewash, rule on top | `src/components/site/questions.tsx` |
| G2 | Footer | | Palm ink | `src/components/site/footer.tsx` |
| G3 | Phone action bar | | Limewash, fixed to bottom | `src/components/site/mobile-bar.tsx` |

The page is assembled in `src/app/page.tsx`, wrapped in `EnquiryProvider` so the Rooms buttons can set the room in the form.

---

## 3. Sections

### G1 Header

```
[Marari Rose Paradise]      Rooms  The walk  Around Marari  Find us  Questions  [WhatsApp us]
```

- Wordmark links to the top of the page.
- Nav links show from 1024 px. Below that, a menu button opens a side sheet with the same links in large type, plus **WhatsApp us** and **Call +91 89434 15172** buttons.
- The **WhatsApp us** button shows from 640 px. On phones, the action bar (G3) takes its place.
- The nav has no link to S4 (Staying with us) or S6 (enquiry form). The hero button and the WhatsApp button cover the form.
- Components: `Button`, `Sheet`, `Separator`.

### S1 Hero

```
+------------------------------------------+----------------------+
| Marari Rose                              |                      |
| Paradise            (huge, condensed)    |   Beach photo        |
| മാരാരി റോസ് പാരഡൈസ്   (pink)              |   portrait 4:5       |
|                                          |                      |
| A family homestay in Kattoor, ...        |                      |
| [Ask about your dates] [See the rooms]   |                      |
| (pin) Korthussery Junction, Kattoor, ... |                      |
+------------------------------------------+----------------------+
```

- The idea: a bilingual Kerala signboard, with the English name and the Malayalam beneath it.
- Copy: "A family homestay in Kattoor, Alappuzha. Air-conditioned rooms, a terrace for slow evenings, and the Arabian Sea at the end of the lane."
- Buttons: **Ask about your dates** goes to S6. **See the rooms** goes to S3.
- Photo: `hero-beach.jpg`, a palm-lined beach. It's a stock photo, not Kattoor.
- Phones: the text comes first, then the photo at no more than 70% of the screen height.

### S2 The walk to the sea (the main feature)

```
The walk to the sea
From our gate to Kattoor Beach is 200 metres, about three minutes on foot. ...

 [home]        [lane, tall]     [boats]        [SEA, tall + wider]
 ●━━━━━━━━━━━━━━●━━━━━━━━━━━━━━━━●━━━━━━━━━━━━━━●   line fills pink as you scroll
 0 m                                            200 m
 Your room     The coconut lane  The fishing boats  Kattoor Beach
 text          text              text               text
```

| Stop | Distance label | Text | Photo |
|---|---|---|---|
| Your room | 0 m | Leave your shoes on the steps. You won't need them where you're going. | `walk-home.jpg` |
| The coconut lane | none | A sandy lane heads west under the palms, past the neighbours' gardens. | `walk-lane.jpg` |
| The fishing boats | none | Kattoor is a fishing village. Come at dawn to watch the boats bring the catch in. | `walk-boats.jpg` |
| Kattoor Beach | 200 m | A long, quiet beach where the sun sets straight into the Arabian Sea. | `walk-sea.jpg` |

- Only the two ends carry distances, because 0 m and 200 m are the only real figures.
- Desktop: a four-column grid. The photos stand on the line, and the last column is wider.
- Phones: a vertical line down the left, with the stops stacked beside it.
- The list stays a real `<ol>`. The line is drawn with CSS pseudo-elements (`.walk-track` in `globals.css`).

### S3 Rooms

```
Rooms                                   Rates start from ₹1,500 a night ...

[ room photo 3:2, 7 cols ]      Family room          (layout flips for the 2nd room)
                                Sleeps 4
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

- Intro: "Rates start from ₹1,500 a night and change with the season. Send us your dates and we'll reply with the exact price."
- **Ask about the … room** selects that room in the form (S6), scrolls there and focuses the Dates field.
- There's no price for each room, only the starting rate.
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

### S5 Around Marari

```
Around Marari                           Kattoor sits on the coast between ...

[ Marari Beach ]   [ Backwaters houseboat ]   [ Fishermen in canoe ]    (captions)

Place                  What's there                                 From us
Kattoor Beach          Quiet sand, fishing boats, sunset ...         200 m
Marari Beach           A wider beach with shacks and sun loungers    about 4 km
Alappuzha Beach        The old pier, the lighthouse ...              about 10 km
Alappuzha backwaters   Houseboats, shikara rides and canoe trips ... about 12 km
Fort Kochi             Chinese fishing nets, cafés ...               about 55 km
Distances are by road and approximate.
```

- On phones, the "What's there" column folds under each place name.
- Components: `Table`.
- Data: `places` in `src/lib/site.ts`.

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

- Dark band. The `dark` class on the section swaps in the backwater-green colours, so the shadcn controls follow automatically.
- Dates: a range calendar in a popover. It shows two months from 768 px and one below that. Past dates are disabled, the stay must be at least one night, and the popover closes once both dates are picked.
- Guests: adults 1 to 8, children 0 to 6.
- Room: single choice. The default is "Not sure yet".
- The message preview updates as the guest types. On desktop it stays in view while the form scrolls.
- **Send on WhatsApp** with no dates chosen shows: "Choose check-in and check-out dates so we can check what's free." With dates, it opens `wa.me/918943415172` in a new tab with the message filled in.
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
- The map is a hand-drawn SVG, not an embedded Google map. Its labels have a halo so the road never cuts through them.
- Data: `gettingHere` in `src/lib/site.ts`.

### S8 Questions

```
Questions                          ▸ What time is check-in and check-out?
Anything else, just ask.           ▸ Can we swim at Kattoor Beach?
Message us on WhatsApp or call ... ▸ Do you serve food?
                                   ▸ Is there parking?
                                   ▸ When is the best time to visit?
                                   ▸ Can you help with houseboats and taxis?
```

- Components: `Accordion`.
- Data: `faqs` in `src/lib/site.ts`.

### G2 Footer

```
Marari Rose Paradise (large)          Korthussery Junction        (wa) WhatsApp
മാരാരി റോസ് പാരഡൈസ്                    Kattoor, Alappuzha          (ph) +91 89434 15172
                                      Kerala, India
Rooms  The walk  Around Marari  Find us  Questions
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
| Walk line (S2) | Fills pink as S2 scrolls through the screen, using CSS scroll-driven animation. With reduced motion turned on, or in browsers without support, the line is simply drawn in full |
| Room buttons (S3) | Select the room in S6, smooth-scroll to it and focus Dates |
| Anchor links | Smooth scroll with 80 px clearance for the sticky header. Instant when reduced motion is on |
| Mobile menu (G1) | Side sheet. It closes when a link is tapped |
| Hover and focus | Standard shadcn focus rings. No other animation by design |

---

## 5. Design system

### Colours

From Kerala house paint. Defined in `src/app/globals.css`.

| Name | Hex | Used for |
|---|---|---|
| Limewash | `#F2F5F0` | Page background |
| Palm ink | `#0E2B25` | Text, footer background |
| Backwater | `#1D5546` | Enquiry band (S6) |
| Mint plaster | `#CDE7DC` | S2 and S5 bands, map paper |
| Hibiscus | `#B8235A` | The one accent: buttons, distance labels, Malayalam name, icons |
| Sea | `#9FD0C6` | Water on the sketch map |
| Muted text | `#4A615A` | Secondary text |
| Rule | `#C5D6CD` | Borders and dividers |

Hibiscus was deepened from `#C8285A` so the small labels on mint pass contrast. The main text and background pairs were checked against WCAG AA (4.5:1 or better).

### Type

| Face | Role | Settings |
|---|---|---|
| Anek Malayalam (variable width and weight) | Headings, buttons, labels, the Malayalam name | `font-display`: width 75, weight 720, line height 0.9. `font-narrow`: width 88 |
| Source Serif 4 | Paragraphs and captions | `prose-serif`: line height 1.62 |

| Element | Size |
|---|---|
| Hero name | Fluid, 76 to 172 px |
| Section headings | Fluid, 52 to 104 px |
| Room names | 48 to 60 px |
| Walk stop titles | 32 to 36 px |
| Body serif | 17 to 22 px |

### Layout

- Content width is at most 1280 px, with 20 px side padding on phones and 32 px from 640 px.
- 12-column grid from 1024 px. Text is left-aligned throughout.
- Sections have 80 px of vertical padding on phones and 112 px on desktop.
- Photos have square corners. Controls have a 6 px radius.

### Changes made to shadcn components

| Component | Change |
|---|---|
| `button.tsx` | Default size is 36 px tall, `lg` 44 px, `icon-lg` 44 px square |
| `toggle.tsx` | `lg` is 44 px. Pressed state is inverted (dark fill, light text) |
| `input.tsx`, `textarea.tsx` | 44 px tall, 16 px text at every size |
| `label.tsx`, `field.tsx` | Labels and titles at 16 px |

---

## 6. Facts register

### From public listings

- Name, phone (+91 89434 15172), address (Korthussery Junction, Kattoor, Alappuzha), map pin
- 200 m to Kattoor Beach
- Family rooms with air-conditioning, private bathrooms and Wi-Fi. Some have a balcony or terrace
- Shared terrace, free parking
- Check-in 12 pm, check-out 11 am
- About ₹1,470 a night

### Guesses to confirm with the owner

Each is marked `CONFIRM` in the code.

| Item | Where |
|---|---|
| "From ₹1,500 a night" | `site.rateFrom` |
| Room names, "Sleeps 4" and "Sleeps 2", spare mattress, balcony room | `rooms` |
| Home-cooked breakfast and dinner on request | `faqs`, S4 |
| Booking houseboats, shikaras and taxis | `faqs`, S4 |
| Airport pickup | `gettingHere` |
| Walk details: lane heading west, neighbours' gardens, shoes on the steps | S2 copy |

### Approximate

All distances in S5 and S7 are estimated from map coordinates and labelled "about".

### Not on the site

Guest reviews, a price for each room, live availability, online payment, house rules beyond check-in times, and any Malayalam beyond the name.

---

## 7. Photo register

All photos are free under the Unsplash License and stored in `src/assets/photos/`. To swap one, replace the file and keep its name. Next.js generates the blur placeholder and sizes automatically.

| File | Used in | Shows | Photographer | Note |
|---|---|---|---|---|
| `hero-beach.jpg` | S1 | Palm-lined beach | Roshan Chakkeeri | |
| `walk-home.jpg` | S2 | Red-tiled Kerala house | Dipu Chandran | Reads as the property: replace first |
| `walk-lane.jpg` | S2 | Sandy path through palms | Faraz Ghori | Reads as the real lane: replace |
| `walk-boats.jpg` | S2 | Striped fishing boat on sand | Praswin Prakashan | |
| `walk-sea.jpg` | S2 | Sunset over the sea | Harish Krishna | Tagged Mararikulam on Unsplash |
| `room-family.jpg` | S3 | Bedroom (render) | Spacejoy | Reads as the real room: replace |
| `room-double.jpg` | S3 | Bedroom with AC unit (render) | Thufeil M | Reads as the real room: replace |
| `meals.jpg` | S4 | Appam with curries | Zoshua Colah | |
| `around-marari.jpg` | S5 | Marari Beach umbrellas | Noufal PV | Really Marari Beach |
| `around-backwaters.jpg` | S5 | Alappuzha houseboat | Abhishek Prasad | |
| `around-fishing.jpg` | S5 | Two fishermen in a canoe | Snehal Krishna | |

---

## 8. File map

```
src/
  app/
    layout.tsx         Fonts, metadata, theme colour, skip link
    page.tsx           Section order
    globals.css        Colours, type utilities, walk layout and animation
    favicon.ico        Still the Next.js default
  assets/photos/       The 11 photos above
  components/
    icons/whatsapp.tsx WhatsApp glyph (lucide has no brand icons)
    site/              One file per section, plus:
      enquiry-context.tsx  Shared room choice, "Ask about this room" button
      enquiry-form.tsx     Form, message builder, WhatsApp hand-off
    ui/                shadcn components (resized as noted in section 5)
  lib/
    site.ts            All facts and copy lists: contact, rooms, places, FAQ, credits
    photos.ts          Photo imports
    utils.ts           cn() helper
```

---

## 9. Known gaps

- **Photos:** the four that read as the property itself (walk home, walk lane, both rooms) are stock.
- **Favicon:** still the Next.js default. There's no social sharing image either.
- **Reviews:** none, by choice. Real Google reviews could go in with the owner's agreement.
- **Search:** no structured data (schema.org `LodgingBusiness`), sitemap or robots file.
- **README:** still the create-next-app boilerplate.
- **Git:** nothing is committed.

---

## 10. Planned sections (not built yet)

These came out of reviewing what a homestay site needs (29 Dec 2026). As of that date the owner hasn't supplied any of the content they need. If one is built before then, it uses clearly marked placeholders, never invented facts or reviews.

| ID | Section | Priority | What it needs from the owner |
|---|---|---|---|
| P1 | Meet your host | Must have | Host names, a photo, a few lines about the family, languages spoken |
| P2 | Photo gallery: outside, garden, terrace, bathrooms, shared spaces | Must have | Real photos (stock would mislead) |
| P3 | Guest reviews | Must have | Real reviews and permission to show them, or a link to Google reviews |
| P4 | House rules and policies: check-in and out, ID, Form C for foreign guests, cancellation, payment, children, smoking and alcohol, quiet hours, who's welcome | Must have | Their actual policies |
| P5 | Experiences the host arranges: canoe trip, cooking lesson, fishing, Ayurveda | Worth adding | Which experiences they offer, and prices |
| P6 | Seasons and offers: monsoon rates, long stays, festivals | Worth adding | Any offers they run |
| P7 | Trust badges: Kerala Tourism approval, Google or Agoda ratings with links | Worth adding | Approval certificate, listing links |

Existing sections that need more:

| ID | Gap |
|---|---|
| S3 Rooms | No price per room, bed types or bathroom photos |
| S4 Staying with us | Food is two lines. It could become its own section |

Skipped on purpose: online payment, live availability calendar, blog, newsletter, Instagram feed, chatbot.

### Suggested page order

1. S1 Hero
2. S2 The walk to the sea
3. P1 Meet your host
4. S3 Rooms
5. P2 Gallery
6. S4 Staying with us and food
7. P5 Experiences
8. S5 Around Marari
9. P3 Reviews
10. P4 Rules and policies
11. S6 Enquiry form
12. S7 Find us
13. S8 Questions
14. G2 Footer
