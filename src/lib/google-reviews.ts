import "server-only"

import { connection } from "next/server"

import { site } from "@/lib/site"

/**
 * Live rating and reviews from Google's Places API (New).
 *
 * Google's terms don't allow review content to be cached or stored, so this
 * runs on every page view: don't add "use cache" here. Each call is billed as
 * Place Details Enterprise + Atmosphere.
 *
 * Google returns at most five reviews, in its own order of relevance.
 */

type LocalizedText = { text: string; languageCode?: string }

export type GoogleReview = {
  name: string
  rating: number
  relativePublishTimeDescription?: string
  text?: LocalizedText
  originalText?: LocalizedText
  authorAttribution: { displayName: string; uri?: string; photoUri?: string }
  googleMapsUri?: string
  flagContentUri?: string
}

export type GooglePlaceReviews = {
  rating: number
  userRatingCount: number
  reviews: GoogleReview[]
  googleMapsLinks?: { reviewsUri?: string; writeAReviewUri?: string }
}

const fields = "rating,userRatingCount,reviews,googleMapsLinks"

/** Null when there's no key, no reviews, or Google can't be reached. */
export async function getGoogleReviews(): Promise<GooglePlaceReviews | null> {
  await connection()

  const key = process.env.GOOGLE_PLACES_API_KEY
  if (!key) return null

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${site.googlePlaceId}?languageCode=en`,
      {
        headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": fields },
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      }
    )
    if (!response.ok) {
      console.error(`Google reviews: ${response.status} ${await response.text()}`)
      return null
    }
    const place: Partial<GooglePlaceReviews> = await response.json()
    if (!place.rating || !place.userRatingCount || !place.reviews?.length) return null
    return place as GooglePlaceReviews
  } catch (error) {
    console.error("Google reviews: request failed", error)
    return null
  }
}
