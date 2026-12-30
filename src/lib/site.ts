/**
 * Everything the page says about the homestay lives here, so the owner's
 * corrections are a one-file change.
 *
 * Phone numbers and email: supplied 30 Dec 2026.
 *
 * Sourced from public listings (Dec 2026): name, Kattoor address,
 * map pin, 200 m to Kattoor Beach, AC family rooms, private bathrooms,
 * Wi-Fi, terrace, free parking, check-in 12 pm / check-out 11 am,
 * rates around ₹1,470 a night.
 *
 * Marked CONFIRM: reasonable guesses for the demo that the owner should check.
 */

export const site = {
  name: "Marari Rose Paradise",
  kind: "Homestay",
  phoneDisplay: "+91 96456 95904",
  phoneHref: "tel:+919645695904",
  phone2Display: "+91 62386 93372",
  phone2Href: "tel:+916238693372",
  // CONFIRM: which of the two numbers is on WhatsApp. Assumed to be the first.
  whatsappNumber: "919645695904",
  email: "mararirose@gmail.com",
  address: {
    line1: "Korthussery Junction",
    line2: "Kattoor, Alappuzha",
    line3: "Kerala, India",
  },
  coordinates: { lat: 9.5706202, lng: 76.3059803 },
  mapsUrl:
    "https://www.google.com/maps/place/Marari+Rose+Paradise+Homestay/@9.5706202,76.3034054,17z/data=!4m9!3m8!1s0x3b0887007e0ab9ed:0x39335fa5fc694bd4!5m2!4m1!1i2!8m2!3d9.5706202!4d76.3059803!16s%2Fg%2F11xz117whw",
  // Worked out from the listing ID in mapsUrl (0x3b08...:0x3933...). Used to fetch reviews.
  googlePlaceId: "ChIJ7bkKfgCHCDsR1Etp_KVfMzk",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=9.5706202,76.3059803",
  checkIn: "12 pm",
  checkOut: "11 am",
} as const

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const navLinks = [
  { href: "#rooms", label: "Rooms" },
  { href: "#places", label: "Places nearby" },
  { href: "#find-us", label: "Find us" },
  { href: "#questions", label: "Questions" },
] as const

export type RoomId = "family" | "balcony" | "unsure"

// CONFIRM: room names, sleeping arrangements, the balcony room and both prices.
// The prices are placeholders: listings only show about ₹1,470 a night overall.
export const rooms = [
  {
    id: "family",
    name: "Family room",
    sleeps: "Sleeps 4",
    price: "₹2,000",
    summary:
      "A big air-conditioned room for two adults and two children, with its own bathroom. Plenty of floor space for suitcases, beach bags and a spare mattress.",
    features: ["Air-conditioning", "Private bathroom", "Free Wi-Fi", "Room for a spare mattress"],
    photo: "family",
    alt: "A double bed with white linen and a wooden bench at its foot",
  },
  {
    id: "balcony",
    name: "Balcony room",
    sleeps: "Sleeps 2",
    price: "₹1,500",
    summary:
      "A double room with a balcony for the evening sea breeze. Good for couples who want a quiet base between the beach and the backwaters.",
    features: ["Air-conditioning", "Private bathroom", "Free Wi-Fi", "Private balcony"],
    photo: "balcony",
    alt: "A calm double room with a wooden headboard wall, plants and an air-conditioner",
  },
] as const

export const roomOptions: { id: RoomId; label: string }[] = [
  { id: "family", label: "Family room" },
  { id: "balcony", label: "Balcony room" },
  { id: "unsure", label: "Not sure yet" },
]

// Nearest first. Road distances from the map pin, measured with OpenStreetMap
// routing (Dec 2026) and rounded. Kattoor Beach comes from the listings.
export const places = [
  {
    id: "kattoorBeach",
    name: "Kattoor Beach",
    distance: "200 m, on foot",
    detail: "Quiet sand, fishing boats in the early morning, and the sun setting into the Arabian Sea.",
    alt: "The sun setting over the Arabian Sea, waves washing up the beach",
  },
  {
    id: "marariBeach",
    name: "Marari Beach",
    distance: "about 4 km",
    detail: "Wide, pale sand with loungers and umbrellas. The one for a slow day by the water.",
    alt: "Pink and green beach umbrellas on the sand at Marari Beach",
  },
  {
    id: "alappuzhaBeach",
    name: "Alappuzha Beach",
    distance: "about 9 km",
    detail: "The remains of an old sea pier, a lighthouse, and snack stalls in the evening.",
    alt: "Weathered posts of the old pier at Alappuzha Beach, a crow on one of them, at dusk",
  },
  {
    id: "backwaters",
    name: "Alappuzha backwaters",
    distance: "about 11 km",
    detail: "Palm-lined canals and village life, seen from a houseboat, a shikara or a small canoe.",
    alt: "A thatched houseboat on a palm-lined backwater canal near Alappuzha",
  },
  {
    id: "kumarakom",
    name: "Kumarakom Bird Sanctuary",
    distance: "about 28 km",
    detail: "Lakeside woods full of birds. Go early in the morning; migrating birds visit from November to February.",
    alt: "Cormorants perched along a bare branch above the Kerala backwaters",
  },
  {
    id: "fortKochi",
    name: "Fort Kochi",
    distance: "about 47 km",
    detail: "Chinese fishing nets on the waterfront, cafés and old colonial streets. Give it a full day.",
    alt: "A Chinese fishing net over the water at Fort Kochi under a pink evening sky",
  },
] as const

export const gettingHere = [
  {
    how: "From Kochi airport",
    detail: "About 80 km, two hours by taxi. Send us your flight and we can arrange a pickup.", // CONFIRM pickup
  },
  {
    how: "By train",
    detail:
      "Mararikulam station is about 4 km away and Alappuzha station about 11 km. Autorickshaws wait at both.",
  },
  {
    how: "By road",
    detail:
      "We're just off NH 66 between Alappuzha and Cherthala. Ask for Korthussery Junction in Kattoor.",
  },
] as const

export const faqs = [
  {
    q: "What time is check-in and check-out?",
    a: `Check-in is from ${site.checkIn} and check-out is by ${site.checkOut}. If you're arriving early or leaving late, tell us and we'll try to work around it.`,
  },
  {
    q: "Can we swim at Kattoor Beach?",
    a: "The sea here can have strong currents, and from June to September the monsoon makes it rough. Ask us or the fishermen where it's safe before you go in.",
  },
  {
    q: "Do you serve food?",
    // CONFIRM meals
    a: "Yes. Home-cooked Kerala breakfast and dinner are available on request. Tell us about any diet needs when you book.",
  },
  {
    q: "Is there parking?",
    a: "Yes, free parking inside the compound.",
  },
  {
    q: "When is the best time to visit?",
    a: "October to March is dry and sunny. April and May are hot. June to September brings the monsoon: green, wet and very quiet.",
  },
  {
    q: "Can you help with houseboats and taxis?",
    // CONFIRM
    a: "Yes. We can book a houseboat or shikara on the Alappuzha backwaters, and arrange taxis to Kochi, Munnar or the airport.",
  },
] as const

export const photoCredits = [
  "Harish Krishna",
  "Spacejoy",
  "Thufeil M",
  "Zoshua Colah",
  "Noufal PV",
  "Sandip Jana",
  "Abhishek Prasad",
  "Kunal Kalra",
  "gaurav kumar",
] as const
