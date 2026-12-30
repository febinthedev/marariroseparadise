import Image from "next/image"

import { placePhotos } from "@/lib/photos"
import { places } from "@/lib/site"
import { cn } from "@/lib/utils"

/*
  Nearest first, and the layout says so on desktop: the beach you can walk to
  stands tall on the left, the short drives fill the block beside it, and the
  day trip runs wide along the bottom. Photos and captions sit on shared rows
  (subgrid), so captions stay level when a name wraps.
*/
type Layout = { item: string; photo: string; sizes: string }

const walkable: Layout = {
  item: "lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:pb-9",
  photo: "aspect-[4/5] lg:row-span-3 lg:aspect-auto",
  sizes: "(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}
const shortDrive: Layout = {
  item: "lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:pb-9",
  photo: "aspect-[3/2] sm:max-lg:aspect-[4/5]",
  sizes: walkable.sizes,
}
const dayTrip: Layout = {
  item: "lg:col-span-3 lg:grid lg:grid-cols-3 lg:items-end lg:gap-x-8",
  photo: "aspect-[3/2] sm:max-lg:aspect-[4/5] lg:col-span-2 lg:aspect-[2/1]",
  sizes: "(min-width: 1280px) 810px, (min-width: 1024px) 66vw, (min-width: 640px) 50vw, 100vw",
}

export function Places() {
  // "dark" makes this a palm-green band.
  return (
    <section id="places" aria-labelledby="places-title" className="dark bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="flex max-w-2xl flex-col gap-5">
          <h2 id="places-title" className="font-display text-[clamp(2.5rem,1.9rem+2.6vw,4.25rem)]">
            Places nearby
          </h2>
          <p className="prose-serif text-lg sm:text-xl">
            The sea on one side, the backwaters on the other. Here&rsquo;s where
            to go, nearest first.
          </p>
        </div>

        <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-5">
          {places.map((place, index) => {
            const layout =
              index === 0 ? walkable : index === places.length - 1 ? dayTrip : shortDrive
            return (
              <li key={place.id} className={cn("flex flex-col gap-5", layout.item)}>
                <div className={cn("relative w-full overflow-hidden", layout.photo)}>
                  <Image
                    src={placePhotos[place.id]}
                    alt={place.alt}
                    fill
                    placeholder="blur"
                    sizes={layout.sizes}
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-[2rem]">{place.name}</h3>
                  <p className="text-lg font-semibold text-primary tabular-nums">{place.distance}</p>
                  <p className="prose-serif max-w-[42ch] text-[1.0625rem] text-foreground/80">
                    {place.detail}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>

        <p className="mt-14 text-sm text-muted-foreground">Distances are by road and approximate.</p>
      </div>
    </section>
  )
}
