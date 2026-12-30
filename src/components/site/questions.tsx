import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs, site, whatsappLink } from "@/lib/site"

export function Questions() {
  return (
    <section id="questions" aria-labelledby="questions-title" className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-28">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <h2
            id="questions-title"
            className="font-display text-[clamp(2.5rem,1.9rem+2.6vw,4.25rem)]"
          >
            Questions
          </h2>
          <p className="prose-serif max-w-[30ch] text-lg text-foreground/80">
            Anything else, just ask.{" "}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground underline underline-offset-4"
            >
              Message us on WhatsApp
            </a>
            , call{" "}
            <a href={site.phoneHref} className="font-semibold whitespace-nowrap underline underline-offset-4">
              {site.phoneDisplay}
            </a>{" "}
            or email{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-semibold whitespace-nowrap underline underline-offset-4"
            >
              {site.email}
            </a>
            .
          </p>
        </div>
        <Accordion className="border-t border-border lg:col-span-8">
          {faqs.map((faq) => (
            <AccordionItem key={faq.q} value={faq.q} className="border-b border-border">
              <AccordionTrigger className="items-center py-5 text-lg sm:text-xl">{faq.q}</AccordionTrigger>
              <AccordionContent>
                <p className="prose-serif max-w-[60ch] pb-3 text-[1.0625rem] text-foreground/80">
                  {faq.a}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
