import Image from "next/image"
import { MapPinIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { photos } from "@/lib/photos"
import { site } from "@/lib/site"

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-7xl gap-10 px-5 pt-10 pb-20 sm:px-8 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pt-16 lg:pb-28"
    >
      <div className="flex flex-col gap-8 lg:col-span-7 lg:pb-4">
        {/* A Kerala signboard: the English name with the Malayalam set beneath it. */}
        <div className="flex flex-col gap-3">
          <h1
            id="hero-title"
            className="font-display text-[clamp(4.75rem,2.2rem+10.5vw,10.75rem)] text-balance"
          >
            Marari Rose Paradise
          </h1>
          <p
            lang="ml"
            className="text-[clamp(1.5rem,1rem+2.4vw,3rem)] leading-tight font-semibold text-muted-foreground"
          >
            {site.nameMalayalam}
          </p>
        </div>

        <p className="prose-serif max-w-[36ch] text-xl text-foreground/85 sm:text-[1.375rem]">
          A family homestay in Kattoor, Alappuzha. Air-conditioned rooms, a
          terrace for slow evenings, and the Arabian Sea at the end of the lane.
        </p>

        <div className="flex flex-wrap gap-3">
          <Button size="lg" nativeButton={false} render={<a href="#enquire" />}>
            Ask about your dates
          </Button>
          <Button size="lg" variant="outline" nativeButton={false} render={<a href="#rooms" />}>
            See the rooms
          </Button>
        </div>

        <p className="flex items-center gap-2 text-muted-foreground">
          <MapPinIcon aria-hidden="true" className="size-4 shrink-0" />
          {site.address.line1}, {site.address.line2}
        </p>
      </div>

      <div className="relative lg:col-span-5">
        <Image
          src={photos.heroBeach}
          alt="A quiet Kerala beach lined with coconut palms, the tide running up the sand"
          preload
          placeholder="blur"
          sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
          className="aspect-[4/5] w-full object-cover max-lg:max-h-[70svh]"
        />
      </div>
    </section>
  )
}
