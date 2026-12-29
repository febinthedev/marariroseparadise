import Image, { type StaticImageData } from "next/image"

import { cn } from "@/lib/utils"
import { photos } from "@/lib/photos"

type Stop = {
  mark?: string
  title: string
  text: string
  photo: StaticImageData
  alt: string
  aspect: string
}

// Only the two ends carry a distance: those are the numbers we know.
const stops: Stop[] = [
  {
    mark: "0 m",
    title: "Your room",
    text: "Leave your shoes on the steps. You won't need them where you're going.",
    photo: photos.walkHome,
    alt: "A red-tiled Kerala house among coconut palms",
    aspect: "aspect-[4/3]",
  },
  {
    title: "The coconut lane",
    text: "A sandy lane heads west under the palms, past the neighbours' gardens.",
    photo: photos.walkLane,
    alt: "A sandy path through tall coconut palms with the sea beyond",
    aspect: "aspect-[4/5]",
  },
  {
    title: "The fishing boats",
    text: "Kattoor is a fishing village. Come at dawn to watch the boats bring the catch in.",
    photo: photos.walkBoats,
    alt: "A striped wooden fishing boat pulled up on the sand, crows perched on its side",
    aspect: "aspect-[4/3]",
  },
  {
    mark: "200 m",
    title: "Kattoor Beach",
    text: "A long, quiet beach where the sun sets straight into the Arabian Sea.",
    photo: photos.walkSea,
    alt: "The sun setting over the Arabian Sea, waves washing up the beach",
    aspect: "aspect-[4/5]",
  },
]

export function Walk() {
  // "dark" makes this a palm-green band; paddy marks the walk itself.
  return (
    <section id="walk" aria-labelledby="walk-title" className="dark bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="flex max-w-2xl flex-col gap-5">
          <h2 id="walk-title" className="font-display text-[clamp(3.25rem,2rem+5vw,6.5rem)]">
            The walk to the sea
          </h2>
          <p className="prose-serif text-lg sm:text-xl">
            From our gate to Kattoor Beach is 200 metres, about three minutes on
            foot. This is the way you&apos;ll go.
          </p>
        </div>

        <ol className="walk-track mt-14 lg:mt-20">
          {stops.map((stop, index) => {
            const isLast = index === stops.length - 1
            return (
              <li key={stop.title} className="walk-stop">
                <div className="walk-photo">
                  <Image
                    src={stop.photo}
                    alt={stop.alt}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 25vw, 90vw"
                    className={cn("w-full object-cover", stop.aspect)}
                  />
                </div>

                <div className="walk-marker" aria-hidden="true">
                  <span
                    className={cn(
                      "block rounded-full border-[3px] border-background",
                      isLast ? "size-5 bg-primary" : "size-4 bg-foreground"
                    )}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  {/* Middle stops keep an empty row on desktop so the titles line up. */}
                  <p
                    aria-hidden={stop.mark ? undefined : true}
                    className={cn(
                      "font-narrow text-lg font-semibold text-primary tabular-nums",
                      !stop.mark && "max-lg:hidden"
                    )}
                  >
                    {stop.mark ?? "\u00a0"}
                  </p>
                  <h3 className="font-display text-[2rem] sm:text-[2.25rem]">{stop.title}</h3>
                  <p className="prose-serif max-w-[34ch] text-[1.0625rem] text-foreground/80">
                    {stop.text}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
