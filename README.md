# Marari Rose Paradise Homestay website

A one-page website for Marari Rose Paradise Homestay in Kattoor, Alappuzha, Kerala. Guests choose their dates, guests and room, and the enquiry opens in WhatsApp with the message already written.

Built with Next.js 16, React 19, Tailwind CSS 4 and shadcn/ui. There is no database.

## Run it on your computer

1. Install the current LTS version of [Node.js](https://nodejs.org).
2. Open a terminal in this folder and run:

   ```bash
   npm install
   npm run dev
   ```

3. Open http://localhost:3000.

To check the production version, run `npm run build`, then `npm run start`.

## Where to change things

| What | Where |
|---|---|
| Phone numbers, email, address, room prices, places, questions, photo credits | `src/lib/site.ts` |
| Images | `src/assets/photos/` |
| "Staying with us" list | `src/components/site/staying.tsx` |
| Other sections of the page | `src/components/site/` |
| Colours | `src/app/globals.css` |

To change an image, replace the file and keep the same file name. If the new photo shows something different, update its `alt` text too.

`BLUEPRINT.md` describes every section and the design in detail.

## Google reviews

The page shows sample reviews, labelled as samples, until a Google key is added. To show the real ones:

1. Create an API key in Google Cloud with **Places API (New)** turned on. Google charges for use above its free monthly limit, so set a daily quota.
2. Create a file named `.env.local` in this folder containing:

   ```
   GOOGLE_PLACES_API_KEY=your-key-here
   ```

3. Add the same setting at your hosting provider.

Never commit the key to Git. The connection to Google hasn't been tested with a real key yet.

## Before going live

- [ ] Confirm the room prices and the other details marked `CONFIRM` in `src/lib/site.ts`.
- [ ] Replace the two room photos (`room-family.jpg` and `room-double.jpg`). They are stock images, not the real rooms.
- [ ] Confirm the source and licence of the main beach photo (`hero-beach.jpg`), or replace it. The other photos are from Unsplash.
- [ ] Add the Google key, or remove the reviews section.
- [ ] Replace the default icon, `src/app/favicon.ico`.

## Hosting

The site needs a host that runs Next.js on a server, such as [Vercel](https://vercel.com). It can't be uploaded as plain HTML files.
