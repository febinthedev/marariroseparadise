/**
 * Everything the page says about the homestay lives here, so the owner's
 * corrections are a one-file change.
 *
 * Sourced from public listings (Dec 2026): name, phone, Kattoor address,
 * map pin, 200 m to Kattoor Beach, AC family rooms, private bathrooms,
 * Wi-Fi, terrace, free parking, check-in 12 pm / check-out 11 am,
 * rates around ₹1,470 a night.
 *
 * Marked CONFIRM: reasonable guesses for the demo that the owner should check.
 */

export const site = {
  name: "Marari Rose Paradise",
  kind: "Homestay",
  phoneDisplay: "+91 89434 15172",
  phoneHref: "tel:+918943415172",
  whatsappNumber: "918943415172",
  address: {
    line1: "Korthussery Junction",
    line2: "Kattoor, Alappuzha",
    line3: "Kerala, India",
  },
  coordinates: { lat: 9.5706202, lng: 76.3059803 },
  mapsUrl:
    "https://www.google.com/maps/place/Marari+Rose+Paradise+Homestay/@9.5706202,76.3034054,17z/data=!4m9!3m8!1s0x3b0887007e0ab9ed:0x39335fa5fc694bd4!5m2!4m1!1i2!8m2!3d9.5706202!4d76.3059803!16s%2Fg%2F11xz117whw",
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
  { href: "#walk", label: "The walk" },
  { href: "#around", label: "Around Marari" },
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

// Distances are approximate road distances from the map pin.
export const places = [
  {
    name: "Kattoor Beach",
    detail: "Quiet sand, fishing boats, sunset over the Arabian Sea",
    distance: "200 m",
  },
  {
    name: "Marari Beach",
    detail: "A wider beach with shacks and sun loungers",
    distance: "about 4 km",
  },
  {
    name: "Alappuzha Beach",
    detail: "The old pier, the lighthouse and evening snack stalls",
    distance: "about 10 km",
  },
  {
    name: "Alappuzha backwaters",
    detail: "Houseboats, shikara rides and canoe trips through village canals",
    distance: "about 12 km",
  },
  {
    name: "Fort Kochi",
    detail: "Chinese fishing nets, cafés and old colonial streets",
    distance: "about 55 km",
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
  "Roshan Chakkeeri",
  "Dipu Chandran",
  "Faraz Ghori",
  "Praswin Prakashan",
  "Harish Krishna",
  "Spacejoy",
  "Thufeil M",
  "Zoshua Colah",
  "Noufal PV",
  "Abhishek Prasad",
  "Snehal Krishna",
] as const
