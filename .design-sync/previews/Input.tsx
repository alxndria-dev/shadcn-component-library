import { Input } from "component-library"

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

export function Default() {
  return (
    <Row label="Default">
      <Input placeholder="Email address" className="max-w-64" />
    </Row>
  )
}

export function Disabled() {
  return (
    <Row label="Disabled">
      <Input placeholder="Disabled" disabled className="max-w-64" />
    </Row>
  )
}

export function Invalid() {
  return (
    <Row label="Invalid">
      <Input
        placeholder="Invalid"
        aria-invalid="true"
        defaultValue="not-an-email"
        className="max-w-64"
      />
    </Row>
  )
}

export function File() {
  return (
    <Row label="File">
      <Input type="file" className="max-w-64" />
    </Row>
  )
}
