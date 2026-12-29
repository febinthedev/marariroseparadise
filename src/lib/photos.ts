/**
 * Placeholder photography from Unsplash (free under the Unsplash License).
 * To use the homestay's own photos, replace the files in src/assets/photos
 * keeping the same file names.
 */
import heroBeach from "@/assets/photos/hero-beach.jpg"
import walkHome from "@/assets/photos/walk-home.jpg"
import walkLane from "@/assets/photos/walk-lane.jpg"
import walkBoats from "@/assets/photos/walk-boats.jpg"
import walkSea from "@/assets/photos/walk-sea.jpg"
import roomFamily from "@/assets/photos/room-family.jpg"
import roomBalcony from "@/assets/photos/room-double.jpg"
import meals from "@/assets/photos/meals.jpg"
import aroundMarari from "@/assets/photos/around-marari.jpg"
import aroundBackwaters from "@/assets/photos/around-backwaters.jpg"
import aroundFishing from "@/assets/photos/around-fishing.jpg"

export const photos = {
  heroBeach,
  walkHome,
  walkLane,
  walkBoats,
  walkSea,
  roomFamily,
  roomBalcony,
  meals,
  aroundMarari,
  aroundBackwaters,
  aroundFishing,
}

export const roomPhotos = {
  family: roomFamily,
  balcony: roomBalcony,
} as const
