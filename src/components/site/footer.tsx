import { MailIcon, PhoneIcon } from "lucide-react"

import { WhatsAppIcon } from "@/components/icons/whatsapp"
import { navLinks, photoCredits, site, whatsappLink } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="bg-foreground pb-24 text-background sm:pb-0">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <p className="font-display text-[clamp(2.5rem,1.9rem+2.6vw,4.25rem)] lg:col-span-6">
            {site.name}
          </p>

          <address className="prose-serif text-lg not-italic text-background/85 lg:col-span-3">
            {site.address.line1}
            <br />
            {site.address.line2}
            <br />
            {site.address.line3}
          </address>

          <ul className="flex flex-col gap-3 text-lg lg:col-span-3">
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
              >
                <WhatsAppIcon className="size-5" />
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2 tabular-nums underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
              >
                <PhoneIcon aria-hidden="true" className="size-5" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={site.phone2Href}
                className="inline-flex items-center gap-2 tabular-nums underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
              >
                <PhoneIcon aria-hidden="true" className="size-5" />
                {site.phone2Display}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
              >
                <MailIcon aria-hidden="true" className="size-5" />
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-background/80 underline-offset-4 hover:text-background hover:underline focus-visible:underline focus-visible:outline-none"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="max-w-[80ch] border-t border-background/15 pt-6 text-sm text-background/60">
          Photos for this preview from Unsplash, by {photoCredits.join(", ")}.
        </p>
      </div>
    </footer>
  )
}
