"use client"

import { createContext, useCallback, useContext, useMemo, useState } from "react"

import { Button } from "@/components/ui/button"
import type { RoomId } from "@/lib/site"

type EnquiryContextValue = {
  room: RoomId
  setRoom: (room: RoomId) => void
  askAbout: (room: RoomId) => void
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null)

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [room, setRoom] = useState<RoomId>("unsure")

  const askAbout = useCallback((next: RoomId) => {
    setRoom(next)
    const form = document.getElementById("enquire")
    if (!form) return
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    form.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" })
    document
      .getElementById("enquiry-dates")
      ?.focus({ preventScroll: true })
  }, [])

  const value = useMemo(() => ({ room, setRoom, askAbout }), [room, askAbout])

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>
}

export function useEnquiry() {
  const context = useContext(EnquiryContext)
  if (!context) throw new Error("useEnquiry must be used inside EnquiryProvider")
  return context
}

export function AskAboutRoomButton({ room, label }: { room: RoomId; label: string }) {
  const { askAbout } = useEnquiry()
  return (
    <Button size="lg" variant="outline" onClick={() => askAbout(room)}>
      Ask about the {label.toLowerCase()}
    </Button>
  )
}
