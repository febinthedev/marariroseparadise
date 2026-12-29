import Image from "next/image"
import {
  AirVentIcon,
  BathIcon,
  BedSingleIcon,
  SunIcon,
  WifiIcon,
  type LucideIcon,
} from "lucide-react"

import { AskAboutRoomButton } from "@/components/site/enquiry-context"
import { cn } from "@/lib/utils"
import { roomPhotos } from "@/lib/photos"
import { rooms, site } from "@/lib/site"

const featureIcons: Record<string, LucideIcon> = {
  "Air-conditioning": AirVentIcon,
  "Private bathroom": BathIcon,
  "Free Wi-Fi": WifiIcon,
  "Room for a spare mattress": BedSingleIcon,
  "Private balcony": SunIcon,
}

export function Rooms() {
  return (
    <section
      id="rooms"
      aria-labelledby="rooms-title"
      className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2
          id="rooms-title"
          className="font-display text-[clamp(3.25rem,2rem+5vw,6.5rem)] lg:col-span-6"
        >
          Rooms
        </h2>
        <p className="prose-serif max-w-[46ch] text-lg sm:text-xl lg:col-span-6 lg:col-start-7">
          Rates start from {site.rateFrom} a night and change with the season.
          Send us your dates and we&apos;ll reply with the exact price.
        </p>
      </div>

      <div className="mt-14 flex flex-col gap-20 lg:mt-20 lg:gap-28">
        {rooms.map((room, index) => {
          const flipped = index % 2 === 1
          return (
            <article
              key={room.id}
              aria-labelledby={`room-${room.id}`}
              className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              <Image
                src={roomPhotos[room.photo]}
                alt={room.alt}
                placeholder="blur"
                sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw"
                className={cn(
                  "aspect-[3/2] w-full object-cover lg:col-span-7",
                  flipped && "lg:order-2 lg:col-start-6"
                )}
              />
              <div
                className={cn(
                  "flex flex-col gap-6 lg:col-span-5 xl:col-span-4",
                  flipped ? "lg:order-1 lg:col-start-1" : "xl:col-start-9"
                )}
              >
                <div className="flex flex-col gap-2">
                  <h3 id={`room-${room.id}`} className="font-display text-5xl sm:text-6xl">
                    {room.name}
                  </h3>
                  <p className="font-narrow text-lg font-semibold text-muted-foreground">{room.sleeps}</p>
                </div>
                <p className="prose-serif text-lg text-foreground/85">{room.summary}</p>
                <ul className="flex flex-col border-t border-border">
                  {room.features.map((feature) => {
                    const Icon = featureIcons[feature]
                    return (
                      <li
                        key={feature}
                        className="flex items-center gap-3 border-b border-border py-3 text-[1.0625rem]"
                      >
                        {Icon ? (
                          <Icon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
                        ) : null}
                        {feature}
                      </li>
                    )
                  })}
                </ul>
                <div>
                  <AskAboutRoomButton room={room.id} label={room.name} />
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
