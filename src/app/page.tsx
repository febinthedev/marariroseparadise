import { Around } from "@/components/site/around"
import { Enquire } from "@/components/site/enquire"
import { EnquiryProvider } from "@/components/site/enquiry-context"
import { FindUs } from "@/components/site/find-us"
import { SiteFooter } from "@/components/site/footer"
import { SiteHeader } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { MobileBar } from "@/components/site/mobile-bar"
import { Questions } from "@/components/site/questions"
import { Rooms } from "@/components/site/rooms"
import { Staying } from "@/components/site/staying"
import { Walk } from "@/components/site/walk"

export default function Home() {
  return (
    <EnquiryProvider>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Walk />
        <Rooms />
        <Staying />
        <Around />
        <Enquire />
        <FindUs />
        <Questions />
      </main>
      <SiteFooter />
      <MobileBar />
    </EnquiryProvider>
  )
}
