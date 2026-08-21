import { Calendar } from "component-library"

export function Default() {
  return (
    <Calendar
      mode="single"
      defaultMonth={new Date(2026, 7, 1)}
      selected={new Date(2026, 7, 20)}
      className="w-fit rounded-md border border-border"
    />
  )
}

export function Range() {
  return (
    <Calendar
      mode="range"
      defaultMonth={new Date(2026, 7, 1)}
      selected={{ from: new Date(2026, 7, 10), to: new Date(2026, 7, 15) }}
      className="w-fit rounded-md border border-border"
    />
  )
}
