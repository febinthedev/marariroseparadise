import type { Metadata, Viewport } from "next"
import { Anek_Malayalam, Source_Serif_4 } from "next/font/google"

import "./globals.css"

// Anek covers Latin and Malayalam, with a width axis for the condensed display cut.
const anek = Anek_Malayalam({
  variable: "--font-anek",
  subsets: ["latin", "malayalam"],
  axes: ["wdth"],
  display: "swap",
})

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Marari Rose Paradise Homestay, Kattoor, Alappuzha",
  description:
    "A family homestay in Kattoor, Alappuzha, 200 metres from Kattoor Beach and a short drive from Marari Beach and the Alappuzha backwaters. Air-conditioned rooms, a terrace and home-cooked Kerala food.",
  openGraph: {
    title: "Marari Rose Paradise Homestay",
    description:
      "A family homestay in Kattoor, Alappuzha, 200 metres from the Arabian Sea.",
    locale: "en_IN",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#e6f2f1",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anek.variable} ${sourceSerif.variable} antialiased`}>
      <body className="min-h-svh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
