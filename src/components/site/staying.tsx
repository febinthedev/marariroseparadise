import Image from "next/image"
import {
  Clock3Icon,
  SailboatIcon,
  SquareParkingIcon,
  SunsetIcon,
  UtensilsCrossedIcon,
  WifiIcon,
} from "lucide-react"

import { photos } from "@/lib/photos"
import { site } from "@/lib/site"

// CONFIRM: meals and booking help are typical for Kerala homestays.
const included = [
  { icon: SunsetIcon, title: "A terrace for evening tea", text: "Catch the sea breeze once the heat goes out of the day." },
  { icon: UtensilsCrossedIcon, title: "Home-cooked Kerala food", text: "Breakfast and dinner on request: appam, puttu, fish curry, whatever's fresh." },
  { icon: SailboatIcon, title: "Help planning your days", text: "We can book houseboats, shikara rides and taxis at local prices." },
  { icon: WifiIcon, title: "Wi-Fi in every room", text: "Fast enough for video calls home." },
  { icon: SquareParkingIcon, title: "Free parking", text: "Inside the compound, off the road." },
  { icon: Clock3Icon, title: `Check-in from ${site.checkIn}`, text: `Check-out by ${site.checkOut}. Ask if you need a little longer.` },
]

export function Staying() {
  return (
    <section
      aria-labelledby="staying-title"
      className="border-t border-border"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-28">
        <div className="flex flex-col gap-10 lg:col-span-7">
          <h2
            id="staying-title"
            className="font-display text-[clamp(2.5rem,1.9rem+2.6vw,4.25rem)]"
          >
            Staying with us
          </h2>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {included.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 border-t border-border py-5">
                <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-muted-foreground" />
                <div className="flex flex-col gap-1">
                  <p className="text-lg font-semibold leading-snug">{title}</p>
                  <p className="prose-serif text-foreground/75">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <figure className="flex flex-col gap-3 lg:col-span-4 lg:col-start-9">
          <Image
            src={photos.meals}
            alt="Appam on a steel plate surrounded by small bowls of Kerala curries"
            placeholder="blur"
            sizes="(min-width: 1024px) 400px, 100vw"
            className="aspect-[3/4] w-full object-cover max-lg:max-h-[80svh]"
          />
          <figcaption className="prose-serif text-sm text-muted-foreground">
            Appam with curries, the classic Kerala breakfast.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
