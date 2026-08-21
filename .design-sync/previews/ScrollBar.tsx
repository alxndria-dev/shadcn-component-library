import { ScrollArea } from "component-library"

export function Default() {
  const tracks = [
    "Midnight City — session mix",
    "Analog Dreams — session mix",
    "Static & Light — session mix",
    "Northbound — session mix",
    "Glass Season — session mix",
    "Paper Moon — session mix",
    "Harbor Lights — session mix",
    "Slow Static — session mix",
    "Afterglow — session mix",
    "Quiet Signal — session mix",
    "Low Tide — session mix",
    "Wide Open — session mix",
    "Faint Echo — session mix",
    "Blue Hour — session mix",
  ]
  return (
    <ScrollArea className="h-48 w-64 rounded-md border border-border">
      <div className="flex flex-col gap-2 p-4 text-sm">
        {tracks.map((track) => (
          <div key={track}>{track}</div>
        ))}
      </div>
    </ScrollArea>
  )
}

export function NearlyFull() {
  const items = [
    "Q3 roadmap review",
    "Design system sync",
    "Customer feedback triage",
    "Sprint retro notes",
  ]
  return (
    <ScrollArea className="h-32 w-56 rounded-md border border-border">
      <div className="flex flex-col gap-2 p-3 text-sm">
        {items.map((item) => (
          <div key={item}>{item}</div>
        ))}
      </div>
    </ScrollArea>
  )
}
