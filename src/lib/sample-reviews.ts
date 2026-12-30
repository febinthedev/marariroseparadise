import type { GooglePlaceReviews } from "@/lib/google-reviews"

/**
 * Invented reviews for the demo, shown only while GOOGLE_PLACES_API_KEY isn't
 * set and always labelled as samples on the page. Keep the labels: these aren't
 * real guests. Delete this file once the live reviews are on.
 */
export const sampleReviews: GooglePlaceReviews = {
  rating: 4.8,
  userRatingCount: 5,
  reviews: [
    {
      name: "sample-1",
      rating: 5,
      relativePublishTimeDescription: "a month ago",
      authorAttribution: { displayName: "Anna" },
      text: {
        languageCode: "en",
        text: "We fell asleep to the sound of the sea and woke up to birds in the palms. The beach is a short stroll away and we often had it to ourselves. The family made us feel at home from the first cup of tea.",
      },
    },
    {
      name: "sample-2",
      rating: 5,
      relativePublishTimeDescription: "2 months ago",
      authorAttribution: { displayName: "James" },
      text: {
        languageCode: "en",
        text: "Appam and curry for breakfast, fresh fish for dinner. We still talk about the food. They also booked our houseboat day on the backwaters, which saved us a lot of planning.",
      },
    },
    {
      name: "sample-3",
      rating: 4,
      relativePublishTimeDescription: "3 months ago",
      authorAttribution: { displayName: "Sophie" },
      text: {
        languageCode: "en",
        text: "Clean, cool room and very kind hosts. It's a quiet village, so don't come for nightlife. Come to slow down.",
      },
    },
    {
      name: "sample-4",
      rating: 5,
      relativePublishTimeDescription: "4 months ago",
      authorAttribution: { displayName: "Marco" },
      text: {
        languageCode: "en",
        text: "Plenty of space for the four of us. The children loved watching the fishing boats come in early in the morning, and we loved the evenings on the terrace.",
      },
    },
    {
      name: "sample-5",
      rating: 5,
      relativePublishTimeDescription: "5 months ago",
      authorAttribution: { displayName: "Emma" },
      text: {
        languageCode: "en",
        text: "Green everywhere you look, and the sea breeze in the evening is just lovely. We planned two nights and stayed four.",
      },
    },
  ],
}
