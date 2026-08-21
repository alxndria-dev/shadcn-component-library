import { Toggle } from "component-library"

const BoldIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 12h9a4 4 0 0 1 0 8H6V4h8a4 4 0 0 1 0 8" />
  </svg>
)

export function Variants() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle aria-label="Toggle bold">
        <BoldIcon />
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle bold">
        <BoldIcon />
      </Toggle>
      <Toggle pressed aria-label="Toggle bold">
        <BoldIcon />
      </Toggle>
      <Toggle disabled aria-label="Toggle bold">
        <BoldIcon />
      </Toggle>
    </div>
  )
}

export function WithText() {
  return (
    <Toggle variant="outline" aria-label="Toggle italic">
      <BoldIcon />
      Bold
    </Toggle>
  )
}
