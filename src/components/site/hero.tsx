import Image from "next/image"

import { Button } from "@/components/ui/button"
import { photos } from "@/lib/photos"

/*
  Morning on the beach. The photo runs edge to edge and up behind the header. On
  desktop the copy sits in the open sky and sea on the left, under a light mist;
  below that the photo dissolves into the page at its foot, where the copy starts. On load, one layer of mist lifts (.hero-mist in globals.css).
*/
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate -mt-16 overflow-hidden lg:h-svh lg:max-h-[66rem] lg:min-h-[40rem]"
    >
      <div className="relative h-[54svh] min-h-80 lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
        <Image
          src={photos.heroBeach}
          alt="A Kerala beach seen from above on a hazy morning, coconut palms along the sand and a calm green sea"
          fill
          preload
          fetchPriority="high"
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-[72%_100%] lg:object-top"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-background to-transparent lg:inset-0 lg:h-auto lg:bg-linear-to-r lg:from-background/75 lg:via-background/45 lg:via-35% lg:to-65%"
        />
        <div aria-hidden="true" className="hero-mist absolute inset-0 bg-background" />
      </div>

      <div className="relative mx-auto -mt-16 w-full max-w-7xl px-5 pb-20 sm:px-8 lg:mt-0 lg:grid lg:grid-cols-12 lg:gap-12 lg:pt-[calc(4rem+clamp(2.5rem,9svh,6.5rem))] lg:pb-0">
        <div className="lg:col-span-6">
          <h1
            id="hero-title"
            className="font-display max-w-[14ch] [--display-weight:520] text-[clamp(2.75rem,1.9rem+3.4vw,5rem)] text-balance"
          >
            Wake up where the palms meet the sea
          </h1>

          <p className="prose-serif mt-6 max-w-[34ch] text-lg text-foreground/90 sm:text-xl">
            Salt breeze in the morning, coconut shade by noon. A family homestay
            on Kerala&rsquo;s quiet Marari coast.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button size="lg" nativeButton={false} render={<a href="#enquire" />}>
              Ask about your dates
            </Button>
            <a
              href="#rooms"
              className="rounded-sm py-2 text-lg font-medium underline decoration-foreground/35 decoration-1 underline-offset-[6px] outline-none hover:decoration-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              See the rooms
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
