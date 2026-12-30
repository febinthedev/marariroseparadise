import Image from "next/image"

import { Button } from "@/components/ui/button"
import { photos } from "@/lib/photos"

/*
  Morning on the beach. The photo runs up behind the header, and dissolves into
  the page colour where the copy sits: to the right on desktop, at its foot
  below that. On load, one layer of mist lifts (.hero-mist in globals.css).
*/
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate -mt-16 overflow-hidden lg:h-svh lg:max-h-[66rem] lg:min-h-[40rem]"
    >
      <div className="relative h-[54svh] min-h-80 lg:absolute lg:inset-y-0 lg:left-0 lg:-z-10 lg:h-auto lg:w-[78%]">
        <Image
          src={photos.heroBeach}
          alt="A quiet Kerala beach lined with coconut palms, the tide running up the sand"
          fill
          preload
          fetchPriority="high"
          placeholder="blur"
          sizes="(min-width: 1024px) 78vw, 100vw"
          className="object-cover object-[0%_30%] lg:object-[50%_4%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-background to-transparent lg:inset-0 lg:h-auto lg:bg-linear-to-l lg:via-background/60 lg:via-25% lg:to-55%"
        />
        <div aria-hidden="true" className="hero-mist absolute inset-0 bg-background" />
      </div>

      <div className="relative mx-auto -mt-16 w-full max-w-7xl px-5 pb-20 sm:px-8 lg:mt-0 lg:grid lg:grid-cols-12 lg:gap-12 lg:pt-[calc(4rem+clamp(2.5rem,9svh,6.5rem))] lg:pb-0">
        <div className="lg:col-span-6 lg:col-start-7">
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
