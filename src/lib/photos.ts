/**
 * Placeholder photography from Unsplash (free under the Unsplash License).
 * To use the homestay's own photos, replace the files in src/assets/photos
 * keeping the same file names.
 */
import heroBeach from "@/assets/photos/hero-beach.jpg"
import roomFamily from "@/assets/photos/room-family.jpg"
import roomBalcony from "@/assets/photos/room-double.jpg"
import meals from "@/assets/photos/meals.jpg"
import kattoorBeach from "@/assets/photos/place-kattoor-beach.jpg"
import marariBeach from "@/assets/photos/place-marari-beach.jpg"
import alappuzhaBeach from "@/assets/photos/place-alappuzha-beach.jpg"
import backwaters from "@/assets/photos/place-backwaters.jpg"
import kumarakom from "@/assets/photos/place-kumarakom.jpg"
import fortKochi from "@/assets/photos/place-fort-kochi.jpg"

export const photos = {
  heroBeach,
  roomFamily,
  roomBalcony,
  meals,
}

export const roomPhotos = {
  family: roomFamily,
  balcony: roomBalcony,
} as const

export const placePhotos = {
  kattoorBeach,
  marariBeach,
  alappuzhaBeach,
  backwaters,
  kumarakom,
  fortKochi,
} as const
