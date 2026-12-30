import { Enquire } from "@/components/site/enquire"
import { EnquiryProvider } from "@/components/site/enquiry-context"
import { FindUs } from "@/components/site/find-us"
import { SiteFooter } from "@/components/site/footer"
import { SiteHeader } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { MobileBar } from "@/components/site/mobile-bar"
import { Places } from "@/components/site/places"
import { Questions } from "@/components/site/questions"
import { Reviews } from "@/components/site/reviews"
import { Rooms } from "@/components/site/rooms"
import { Staying } from "@/components/site/staying"

export default function Home() {
  return (
    <EnquiryProvider>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Rooms />
        <Places />
        <Staying />
        <Reviews />
        <Enquire />
        <FindUs />
        <Questions />
      </main>
      <SiteFooter />
      <MobileBar />
    </EnquiryProvider>
  )
}
