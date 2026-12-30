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
import { rooms } from "@/lib/site"

const featureIcons: Record<string, LucideIcon> = {
  "Air-conditioning": AirVentIcon,
  "Private bathroom": BathIcon,
  "Free Wi-Fi": WifiIcon,
  "Room for a spare mattress": BedSingleIcon,
  "Private balcony": SunIcon,
}

export function Rooms() {
  // The hero fades out into sea mist, so this band is a shade deeper to mark where
  // Rooms begins. Its hairlines are deepened to match.
  return (
    <section
      id="rooms"
      aria-labelledby="rooms-title"
      className="bg-secondary [--border:color-mix(in_oklab,var(--palm)_28%,var(--mist))]"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <h2
          id="rooms-title"
          className="font-display text-[clamp(2.5rem,1.9rem+2.6vw,4.25rem)]"
        >
          Rooms
        </h2>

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
                    <h3 id={`room-${room.id}`} className="font-display text-4xl sm:text-5xl">
                      {room.name}
                    </h3>
                    <p className="text-lg font-semibold text-muted-foreground">{room.sleeps}</p>
                    <p className="mt-2 text-lg text-muted-foreground">
                      <span className="text-3xl font-semibold text-foreground tabular-nums">
                        {room.price}
                      </span>{" "}
                      a night
                    </p>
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
      </div>
    </section>
  )
}
