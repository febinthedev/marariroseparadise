import { PhoneIcon } from "lucide-react"

import { WhatsAppIcon } from "@/components/icons/whatsapp"
import { Button } from "@/components/ui/button"
import { site, whatsappLink } from "@/lib/site"

/** Phones only: the two ways to reach the homestay, always in thumb reach. */
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden">
      <div className="grid grid-cols-[1fr_auto] gap-2">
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
          Call
        </Button>
      </div>
    </div>
  )
}
