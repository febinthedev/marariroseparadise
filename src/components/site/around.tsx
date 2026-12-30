import Image from "next/image"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { photos } from "@/lib/photos"
import { places } from "@/lib/site"

const scenes = [
  {
    photo: photos.aroundMarari,
    alt: "Pink and green beach umbrellas on the sand at Marari Beach",
    caption: "Marari Beach, a short drive north",
  },
  {
    photo: photos.aroundBackwaters,
    alt: "A thatched houseboat on a palm-lined backwater canal near Alappuzha",
    caption: "A houseboat on the Alappuzha backwaters",
  },
  {
    photo: photos.aroundFishing,
    alt: "Two fishermen in a wooden canoe casting a net on calm water",
    caption: "Fishermen casting nets at first light",
  },
]

export function Around() {
  return (
    <section id="around" aria-labelledby="around-title" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2
            id="around-title"
            className="font-display text-[clamp(2.5rem,1.9rem+2.6vw,4.25rem)] lg:col-span-6"
          >
            Around Marari
          </h2>
          <p className="prose-serif max-w-[46ch] text-lg sm:text-xl lg:col-span-6 lg:col-start-7">
            Kattoor sits on the coast between Marari Beach and Alappuzha town,
            so you can spend the morning on the sand and the afternoon on the
            backwaters.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {scenes.map((scene) => (
            <figure key={scene.caption} className="flex flex-col gap-3">
              <Image
                src={scene.photo}
                alt={scene.alt}
                placeholder="blur"
                sizes="(min-width: 1280px) 400px, (min-width: 640px) 33vw, 100vw"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="prose-serif text-sm text-foreground/75">
                {scene.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <Table className="mt-14 text-base">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[30%]">Place</TableHead>
              <TableHead className="hidden sm:table-cell">What&apos;s there</TableHead>
              <TableHead className="text-right">From us</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {places.map((place) => (
              <TableRow key={place.name} className="border-foreground/15 hover:bg-transparent">
                <TableCell className="py-5 align-top whitespace-normal">
                  <span className="font-display block text-[1.75rem] sm:text-3xl">{place.name}</span>
                  <span className="prose-serif mt-1 block text-[0.95rem] text-foreground/75 sm:hidden">
                    {place.detail}
                  </span>
                </TableCell>
                <TableCell className="prose-serif hidden py-5 align-top text-[1.0625rem] whitespace-normal text-foreground/80 sm:table-cell">
                  {place.detail}
                </TableCell>
                <TableCell className="py-5 text-right align-top font-semibold tabular-nums">
                  {place.distance}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p className="mt-4 text-sm text-muted-foreground">Distances are by road and approximate.</p>
      </div>
    </section>
  )
}
