import { EnquiryForm } from "@/components/site/enquiry-form"

export function Enquire() {
  return (
    // "dark" scopes the backwater-green tokens so the form controls follow suit.
    <section
      id="enquire"
      aria-labelledby="enquire-title"
      className="dark scroll-mt-16 bg-background text-foreground"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-20 sm:px-8 lg:gap-16 lg:py-28">
        <div className="flex max-w-2xl flex-col gap-5">
          <h2
            id="enquire-title"
            className="font-display text-[clamp(2.5rem,1.9rem+2.6vw,4.25rem)]"
          >
            Ask about your dates
          </h2>
          <p id="enquire-intro" className="prose-serif text-lg text-foreground/85 sm:text-xl">
            Fill this in and WhatsApp opens with your message already written.
            We&apos;ll reply with what&apos;s free and the price for your stay.
          </p>
        </div>
        <EnquiryForm />
      </div>
    </section>
  )
}
