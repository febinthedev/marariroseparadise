import { ExternalLinkIcon, NavigationIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { gettingHere, site } from "@/lib/site"

/** A hand-drawn style sketch of the coast around Kattoor. Not to scale. */
function AreaSketch() {
  const palms = [
    [132, 40], [140, 96], [128, 150], [136, 196], [146, 300], [134, 340],
    [142, 392], [150, 432], [162, 120], [170, 330], [158, 210], [176, 270],
  ]
  return (
    <svg
      viewBox="0 0 360 480"
      role="img"
      aria-labelledby="sketch-title sketch-desc"
      className="h-auto w-full"
    >
      <title id="sketch-title">Sketch map of Kattoor</title>
      <desc id="sketch-desc">
        Marari Rose Paradise sits in Kattoor, 200 metres inland from the Arabian
        Sea. Marari Beach is about 4 kilometres north, Alappuzha about 10
        kilometres south, and the backwaters lie to the east beyond NH 66.
      </desc>

      {/* Arabian Sea */}
      <path
        d="M0 0H108C116 70 104 150 114 230S126 390 124 480H0Z"
        className="fill-background"
      />
      <g className="stroke-foreground/25" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M30 60q8-6 16 0t16 0" />
        <path d="M54 150q8-6 16 0t16 0" />
        <path d="M24 300q8-6 16 0t16 0" />
        <path d="M60 390q8-6 16 0t16 0" />
      </g>
      <text
        x="62"
        y="240"
        transform="rotate(-90 62 240)"
        textAnchor="middle"
        className="fill-foreground/80 font-narrow text-[16px] font-semibold"
      >
        Arabian Sea
      </text>

      {/* Backwaters to the east */}
      <path
        d="M360 0H306C318 60 296 130 316 196S300 330 322 400 310 450 316 480H360Z"
        className="fill-background"
      />
      <text
        x="338"
        y="300"
        transform="rotate(90 338 300)"
        textAnchor="middle"
        className="fill-foreground/80 font-narrow text-[16px] font-semibold"
      >
        Backwaters
      </text>

      {/* Coconut palms along the coast */}
      <g className="fill-foreground/15">
        {palms.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />
        ))}
      </g>

      {/* NH 66 */}
      <path
        d="M268 0C274 120 262 250 276 480"
        className="stroke-foreground/35"
        strokeWidth="5"
        fill="none"
      />
      <g transform="translate(250 150)">
        <rect width="44" height="22" rx="4" className="fill-background stroke-foreground/50" strokeWidth="1.5" />
        <text x="22" y="15.5" textAnchor="middle" className="fill-foreground text-[12px] font-semibold">
          NH 66
        </text>
      </g>

      {/* Labels get a halo in the map's paper colour so lines never cut through them. */}
      <g className="stroke-secondary" strokeWidth="5" strokeLinejoin="round" paintOrder="stroke">
      {/* Marari Beach, north */}
      <circle cx="110" cy="70" r="6" className="fill-foreground" />
      <text x="122" y="66" className="fill-foreground text-[15px] font-semibold">Marari Beach</text>
      <text x="122" y="83" className="fill-foreground/70 text-[14px]">about 4 km</text>

      {/* The lane from the homestay to the sea */}
      <path
        d="M168 262C150 258 136 262 118 258"
        className="stroke-foreground"
        strokeWidth="2.5"
        strokeDasharray="2 6"
        strokeLinecap="round"
        fill="none"
      />
      <text x="138" y="246" textAnchor="middle" className="fill-foreground text-[14px] font-semibold">
        200 m
      </text>

      {/* The homestay */}
      <circle cx="172" cy="262" r="15" className="fill-primary/60" />
      <circle cx="172" cy="262" r="7" className="fill-primary stroke-foreground" strokeWidth="2.5" />
      <text x="194" y="262" className="fill-foreground text-[16px] font-bold">Marari Rose</text>
      <text x="194" y="279" className="fill-foreground text-[16px] font-bold">Paradise</text>
      <text x="194" y="298" className="fill-foreground/70 text-[14px]">Kattoor</text>

      {/* Alappuzha, south */}
      <path d="M168 430v26m-6-7 6 7 6-7" className="stroke-foreground" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="182" y="440" className="fill-foreground text-[15px] font-semibold">Alappuzha</text>
      <text x="182" y="457" className="fill-foreground/70 text-[14px]">about 10 km</text>

      </g>

      {/* North */}
      <g transform="translate(292 36)" className="fill-foreground">
        <path d="M0 -14 6 4 0 0 -6 4Z" />
        <text y="20" textAnchor="middle" className="text-[12px] font-semibold">N</text>
      </g>
    </svg>
  )
}

export function FindUs() {
  return (
    <section
      id="find-us"
      aria-labelledby="find-us-title"
      className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-28"
    >
      <div className="flex flex-col gap-10 lg:col-span-6">
        <div className="flex flex-col gap-5">
          <h2
            id="find-us-title"
            className="font-display text-[clamp(3.25rem,2rem+5vw,6.5rem)]"
          >
            Find us
          </h2>
          <address className="prose-serif text-xl not-italic">
            {site.name}
            <br />
            {site.address.line1}
            <br />
            {site.address.line2}
            <br />
            {site.address.line3}
          </address>
          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              nativeButton={false}
              render={<a href={site.directionsUrl} target="_blank" rel="noopener noreferrer" />}
            >
              <NavigationIcon data-icon="inline-start" />
              Get directions
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" />}
            >
              <ExternalLinkIcon data-icon="inline-start" />
              Open in Google Maps
            </Button>
          </div>
        </div>

        <dl className="flex flex-col border-t border-border">
          {gettingHere.map((item) => (
            <div
              key={item.how}
              className="grid gap-1 border-b border-border py-5 sm:grid-cols-[11rem_1fr] sm:gap-6"
            >
              <dt className="text-lg font-semibold">{item.how}</dt>
              <dd className="prose-serif text-[1.0625rem] text-foreground/80">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </div>

      <figure className="flex flex-col gap-3 lg:col-span-5 lg:col-start-8">
        <div className="bg-secondary p-4 sm:p-6">
          <AreaSketch />
        </div>
        <figcaption className="text-sm text-muted-foreground">
          Sketch, not to scale. Use Google Maps for directions.
        </figcaption>
      </figure>
    </section>
  )
}
