import { Slider } from "component-library"

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      {children}
    </div>
  )
}

export function Default() {
  return (
    <Row label="Default">
      <Slider defaultValue={[50]} className="max-w-64" />
    </Row>
  )
}

export function Range() {
  return (
    <Row label="Range">
      <Slider defaultValue={[25, 75]} className="max-w-64" />
    </Row>
  )
}

export function Disabled() {
  return (
    <Row label="Disabled">
      <Slider defaultValue={[40]} disabled className="max-w-64" />
    </Row>
  )
}
