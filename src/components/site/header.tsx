"use client"

import { MenuIcon, PhoneIcon } from "lucide-react"

import { WhatsAppIcon } from "@/components/icons/whatsapp"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { navLinks, site, whatsappLink } from "@/lib/site"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-background/75">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-5 sm:px-8">
        <a
          href="#top"
          className="flex flex-col leading-none outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className="font-display text-2xl">{site.name}</span>
          <span className="sr-only">, back to top</span>
        </a>

        <nav aria-label="Sections" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Button
                  variant="ghost"
                  nativeButton={false}
                  render={<a href={link.href} />}
                >
                  {link.label}
                </Button>
              </li>
            ))}
          </ul>
        </nav>

        <Button
          nativeButton={false}
          render={<a href={whatsappLink()} target="_blank" rel="noopener noreferrer" />}
          className="ml-auto hidden sm:inline-flex lg:ml-0"
        >
          <WhatsAppIcon data-icon="inline-start" />
          WhatsApp us
        </Button>

        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                className="ml-auto sm:ml-0 lg:hidden"
                aria-label="Open menu"
              />
            }
          >
            <MenuIcon />
          </SheetTrigger>
          <SheetContent side="right" className="bg-background">
            <SheetHeader>
              <SheetTitle className="font-display text-3xl">{site.name}</SheetTitle>
              <SheetDescription>
                {site.address.line1}, {site.address.line2}
              </SheetDescription>
            </SheetHeader>
            <nav aria-label="Sections" className="px-4">
              <ul className="flex flex-col">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <SheetClose
                      nativeButton={false}
                      render={
                        <a
                          href={link.href}
                          className="font-display block py-3 text-3xl outline-none focus-visible:underline focus-visible:underline-offset-4"
                        />
                      }
                    >
                      {link.label}
                    </SheetClose>
                  </li>
                ))}
              </ul>
            </nav>
            <Separator className="mx-4 w-auto" />
            <div className="flex flex-col gap-2 px-4">
              <Button
                size="lg"
                nativeButton={false}
                render={<a href={whatsappLink()} target="_blank" rel="noopener noreferrer" />}
              >
                <WhatsAppIcon data-icon="inline-start" />
                WhatsApp us
              </Button>
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                render={<a href={site.phoneHref} />}
              >
                <PhoneIcon data-icon="inline-start" />
                Call {site.phoneDisplay}
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
