import { Suspense } from "react"
import Image from "next/image"
import { ExternalLinkIcon, StarIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { getGoogleReviews, type GoogleReview } from "@/lib/google-reviews"
import { sampleReviews } from "@/lib/sample-reviews"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

/*
  Google's display rules shape this section: the author's name, photo and profile
  link, a link to each review, "Google Maps" in its own type style, and a note on
  the order. Keep them all, and don't filter the reviews.
*/

const textLink =
  "underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-secondary">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <h2
          id="reviews-title"
          className="font-display text-[clamp(2.5rem,1.9rem+2.6vw,4.25rem)]"
        >
          What guests say
        </h2>
        <Suspense
          fallback={
            <p className="prose-serif mt-8 min-h-80 text-lg text-muted-foreground">
              Loading reviews from Google&hellip;
            </p>
          }
        >
          <LiveReviews />
        </Suspense>
      </div>
    </section>
  )
}

async function LiveReviews() {
  const live = await getGoogleReviews()
  // Samples are for the demo only: with a key set, a failed request never shows them.
  const sample = !live && !process.env.GOOGLE_PLACES_API_KEY
  const place = sample ? sampleReviews : live

  if (!place) {
    return (
      <div className="mt-6 flex flex-col items-start gap-8">
        <p className="prose-serif max-w-[44ch] text-lg sm:text-xl">
          Our reviews are on Google, written by the people who stayed here.
        </p>
        <ReviewsButton href={site.mapsUrl} />
      </div>
    )
  }

  const { rating, userRatingCount, reviews, googleMapsLinks } = place

  return (
    <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-12">
      <div className="flex flex-col items-start gap-6 self-start lg:sticky lg:top-28 lg:col-span-4">
        <div className="flex flex-col gap-3">
          <p className="font-display text-[clamp(5rem,4rem+4vw,8rem)] leading-[0.85]">
            {rating.toFixed(1)}
            <span className="sr-only"> out of 5</span>
          </p>
          <Stars rating={rating} className="[&_svg]:size-6" />
          <p className="text-lg">
            {sample ? (
              "Sample rating"
            ) : (
              <>
                {userRatingCount.toLocaleString("en-IN")}{" "}
                {userRatingCount === 1 ? "rating" : "ratings"} on <GoogleMapsName />
              </>
            )}
          </p>
        </div>
        <ReviewsButton href={googleMapsLinks?.reviewsUri ?? site.mapsUrl} />
        {googleMapsLinks?.writeAReviewUri && (
          <a
            href={googleMapsLinks.writeAReviewUri}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(textLink, "text-lg font-semibold")}
          >
            Stayed with us? Write a review
          </a>
        )}
        <p className="max-w-[38ch] text-sm text-muted-foreground">
          {sample ? (
            <>
              These are sample reviews for this preview, not real guests. Live
              reviews from Google will take their place.
            </>
          ) : (
            <>
              Shown in Google&rsquo;s order, most relevant first, with none left
              out by us. Reviews aren&rsquo;t verified by Google, but Google
              checks for and removes fake content when it&rsquo;s identified.
            </>
          )}
        </p>
      </div>

      <ul className="border-t border-foreground/20 lg:col-span-8">
        {reviews.map((review) => (
          <Review key={review.name} review={review} sample={sample} />
        ))}
      </ul>
    </div>
  )
}

function Review({ review, sample }: { review: GoogleReview; sample: boolean }) {
  const { authorAttribution: author, text, originalText } = review
  const translated =
    text?.languageCode && originalText?.languageCode
      ? text.languageCode.split("-")[0] !== originalText.languageCode.split("-")[0]
      : false

  return (
    <li className="flex flex-col gap-4 border-b border-foreground/20 py-8">
      <div className="flex items-center gap-4">
        {sample && (
          <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-foreground text-xl text-background"
          >
            {author.displayName[0]}
          </span>
        )}
        {author.photoUri && (
          // Unoptimized: the image optimizer would keep a copy, which Google doesn't allow.
          <Image
            src={author.photoUri}
            alt=""
            width={44}
            height={44}
            unoptimized
            referrerPolicy="no-referrer"
            className="size-11 shrink-0 rounded-full object-cover"
          />
        )}
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className="text-lg leading-snug font-semibold break-words">
            {author.uri ? (
              <a
                href={author.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {author.displayName}
              </a>
            ) : (
              author.displayName
            )}
          </h3>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
            <Stars rating={review.rating} label />
            {review.relativePublishTimeDescription}
          </div>
        </div>
      </div>

      {text?.text && (
        <p
          lang={text.languageCode}
          className="prose-serif line-clamp-6 max-w-[65ch] text-[1.0625rem] whitespace-pre-line sm:text-lg"
        >
          {text.text}
        </p>
      )}

      <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
        {sample && <span>Sample review</span>}
        {translated && <span>Translated by Google</span>}
        {review.googleMapsUri && (
          <a
            href={review.googleMapsUri}
            target="_blank"
            rel="noopener noreferrer"
            className={textLink}
          >
            Read on <GoogleMapsName />
            <span className="sr-only">, review by {author.displayName}</span>
          </a>
        )}
        {review.flagContentUri && (
          <a
            href={review.flagContentUri}
            target="_blank"
            rel="noopener noreferrer"
            className={textLink}
          >
            Report<span className="sr-only"> review by {author.displayName}</span>
          </a>
        )}
      </p>
    </li>
  )
}

/** Palm, not paddy: paddy is unreadable on the light bands. */
function Stars({
  rating,
  label = false,
  className,
}: {
  rating: number
  label?: boolean
  className?: string
}) {
  const row = (filled: boolean) =>
    Array.from({ length: 5 }, (_, i) => (
      <StarIcon
        key={i}
        aria-hidden="true"
        strokeWidth={1.5}
        className={cn("size-4 shrink-0", filled && "fill-current")}
      />
    ))
  return (
    <span className={cn("relative inline-flex w-fit text-foreground", className)}>
      {label && <span className="sr-only">{rating} out of 5 stars</span>}
      <span className="flex">{row(false)}</span>
      <span
        className="absolute inset-y-0 left-0 flex overflow-hidden"
        style={{ width: `${(rating / 5) * 100}%` }}
      >
        {row(true)}
      </span>
    </span>
  )
}

/** Google's attribution style: Roboto, regular, #1F1F1F, 12 to 16 px, never wrapped or translated. */
function GoogleMapsName() {
  return (
    <span
      translate="no"
      className="font-[Roboto,Arial,sans-serif] text-[0.875rem] font-normal tracking-normal whitespace-nowrap text-[#1f1f1f]"
    >
      Google Maps
    </span>
  )
}

function ReviewsButton({ href }: { href: string }) {
  return (
    <Button
      size="lg"
      nativeButton={false}
      render={<a href={href} target="_blank" rel="noopener noreferrer" />}
    >
      <ExternalLinkIcon data-icon="inline-start" />
      Read all reviews
    </Button>
  )
}
