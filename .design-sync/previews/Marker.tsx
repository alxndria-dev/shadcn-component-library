import { Marker, MarkerContent, MarkerIcon } from "component-library"

const SparklesIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m12 3-1.9 4.9L5 9.8l4.9 1.9L12 16.6l1.9-4.9 4.9-1.9-4.9-1.9Z" />
  </svg>
)

export function Default() {
  return (
    <div className="flex w-80 flex-col gap-3">
      <Marker>
        <MarkerIcon>
          <SparklesIcon />
        </MarkerIcon>
        <MarkerContent>Summary generated</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
    </div>
  )
}
