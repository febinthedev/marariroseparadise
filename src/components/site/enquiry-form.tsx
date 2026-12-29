"use client"

import { useId, useState } from "react"
import { differenceInCalendarDays, format, startOfToday } from "date-fns"
import { CalendarDaysIcon, MinusIcon, PhoneIcon, PlusIcon } from "lucide-react"
import type { DateRange } from "react-day-picker"

import { WhatsAppIcon } from "@/components/icons/whatsapp"
import { useEnquiry } from "@/components/site/enquiry-context"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { roomOptions, site, whatsappLink, type RoomId } from "@/lib/site"

function plural(count: number, one: string, many: string) {
  return `${count} ${count === 1 ? one : many}`
}

function describeDates(range: DateRange | undefined) {
  if (!range?.from) return null
  if (!range.to) return `${format(range.from, "EEE d MMM yyyy")}, check-out not chosen`
  const nights = differenceInCalendarDays(range.to, range.from)
  const sameYear = range.from.getFullYear() === range.to.getFullYear()
  const from = format(range.from, sameYear ? "EEE d MMM" : "EEE d MMM yyyy")
  const to = format(range.to, "EEE d MMM yyyy")
  return `${from} to ${to} (${plural(nights, "night", "nights")})`
}

function buildMessage(input: {
  range: DateRange | undefined
  adults: number
  kids: number
  room: RoomId
  name: string
  note: string
}) {
  const roomLabel = roomOptions.find((option) => option.id === input.room)?.label
  const guests = [plural(input.adults, "adult", "adults")]
  if (input.kids > 0) guests.push(plural(input.kids, "child", "children"))

  const lines = [
    `Hello ${site.name}, I'd like to check availability.`,
    "",
    `Dates: ${describeDates(input.range) ?? "not chosen yet"}`,
    `Guests: ${guests.join(", ")}`,
    `Room: ${roomLabel}`,
  ]
  if (input.name.trim()) lines.push(`Name: ${input.name.trim()}`)
  if (input.note.trim()) lines.push("", input.note.trim())
  return lines.join("\n")
}

function Stepper({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  onChange: (value: number) => void
}) {
  const id = useId()
  return (
    <Field orientation="horizontal" className="justify-between">
      <FieldTitle id={id}>
        {label}
      </FieldTitle>
      <div role="group" aria-labelledby={id} className="flex items-center gap-1">
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          aria-label={`Fewer ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
        >
          <MinusIcon />
        </Button>
        <output aria-live="polite" className="w-10 text-center text-xl font-semibold tabular-nums">
          {value}
        </output>
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          aria-label={`More ${label.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
        >
          <PlusIcon />
        </Button>
      </div>
    </Field>
  )
}

export function EnquiryForm() {
  const { room, setRoom } = useEnquiry()
  const [range, setRange] = useState<DateRange | undefined>()
  const [calendarOpen, setCalendarOpen] = useState(false)
  // "Today" and the month count are read when the calendar opens, never during render.
  const [today, setToday] = useState<Date | null>(null)
  const [months, setMonths] = useState(1)
  const [adults, setAdults] = useState(2)
  const [kids, setKids] = useState(0)
  const [name, setName] = useState("")
  const [note, setNote] = useState("")
  const [datesInvalid, setDatesInvalid] = useState(false)

  const message = buildMessage({ range, adults, kids, room, name, note })
  const datesLabel = describeDates(range)

  function handleCalendarOpen(open: boolean) {
    if (open) {
      setToday(startOfToday())
      setMonths(window.matchMedia("(min-width: 768px)").matches ? 2 : 1)
    }
    setCalendarOpen(open)
  }

  function handleRangeSelect(next: DateRange | undefined) {
    setRange(next)
    if (next?.from && next?.to) {
      setDatesInvalid(false)
      setCalendarOpen(false)
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!range?.from || !range?.to) {
      setDatesInvalid(true)
      document.getElementById("enquiry-dates")?.focus()
      return
    }
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer")
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="grid gap-12 lg:grid-cols-12 lg:gap-12"
      aria-describedby="enquire-intro"
    >
      <FieldGroup className="gap-8 lg:col-span-7">
        <Field data-invalid={datesInvalid || undefined}>
          <FieldLabel htmlFor="enquiry-dates">
            Dates
          </FieldLabel>
          <Popover open={calendarOpen} onOpenChange={handleCalendarOpen}>
            <PopoverTrigger
              render={
                <Button
                  id="enquiry-dates"
                  type="button"
                  variant="outline"
                  size="lg"
                  aria-invalid={datesInvalid || undefined}
                  aria-describedby={datesInvalid ? "enquiry-dates-error" : undefined}
                  className="w-full justify-start"
                />
              }
            >
              <CalendarDaysIcon data-icon="inline-start" />
              {datesLabel ?? "Choose check-in and check-out"}
            </PopoverTrigger>
            <PopoverContent align="start" className="w-auto p-0">
              {today ? (
                <Calendar
                  mode="range"
                  min={1}
                  resetOnSelect
                  numberOfMonths={months}
                  defaultMonth={range?.from ?? today}
                  selected={range}
                  onSelect={handleRangeSelect}
                  disabled={{ before: today }}
                  startMonth={today}
                  className="[--cell-size:--spacing(10)]"
                />
              ) : null}
            </PopoverContent>
          </Popover>
          {datesInvalid ? (
            <FieldError id="enquiry-dates-error">
              Choose check-in and check-out dates so we can check what&apos;s free.
            </FieldError>
          ) : (
            <FieldDescription>Check-in from {site.checkIn}, check-out by {site.checkOut}.</FieldDescription>
          )}
        </Field>

        <FieldSet>
          <FieldLegend>Guests</FieldLegend>
          <FieldGroup className="gap-3">
            <Stepper label="Adults" value={adults} min={1} max={8} onChange={setAdults} />
            <Stepper label="Children" value={kids} min={0} max={6} onChange={setKids} />
          </FieldGroup>
        </FieldSet>

        <FieldSet>
          <FieldLegend>Room</FieldLegend>
          <ToggleGroup
            variant="outline"
            size="lg"
            value={[room]}
            onValueChange={(value) => {
              const next = value[0] as RoomId | undefined
              if (next) setRoom(next)
            }}
            aria-label="Room"
            className="flex-wrap"
          >
            {roomOptions.map((option) => (
              <ToggleGroupItem key={option.id} value={option.id}>
                {option.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </FieldSet>

        <Field>
          <FieldLabel htmlFor="enquiry-name">
            Your name
          </FieldLabel>
          <Input
            id="enquiry-name"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="enquiry-note">
            Anything else?
          </FieldLabel>
          <Textarea
            id="enquiry-note"
            name="note"
            placeholder="Arrival time, airport pickup, food preferences"
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </Field>
      </FieldGroup>

      <div className="flex flex-col gap-5 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
        <div className="flex flex-col gap-3">
          <p id="message-preview-label" className="text-base font-medium">
            Your message
          </p>
          <div
            role="region"
            aria-labelledby="message-preview-label"
            className="rounded-lg rounded-tl-none bg-card px-5 py-4 text-card-foreground"
          >
            <p className="prose-serif text-[1.0625rem] whitespace-pre-wrap">
              {message}
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            WhatsApp opens with this ready to send. You can still change it there.
          </p>
        </div>
        <Button type="submit" size="lg" className="w-full">
          <WhatsAppIcon data-icon="inline-start" />
          Send on WhatsApp
        </Button>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-muted-foreground">
          Prefer to talk?
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-foreground underline underline-offset-4"
          >
            <PhoneIcon aria-hidden="true" className="size-4" />
            Call {site.phoneDisplay}
          </a>
        </p>
      </div>
    </form>
  )
}
