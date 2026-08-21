import { Button, Spinner } from "component-library"

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 5v14M5 12h14" />
  </svg>
)
const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 5L2 7" />
  </svg>
)
const SendIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </svg>
)

export function Variants() {
  return (
    <Row label="Variants (size=default)">
      <Button variant="default">default</Button>
      <Button variant="destructive">destructive</Button>
      <Button variant="outline">outline</Button>
      <Button variant="secondary">secondary</Button>
      <Button variant="ghost">ghost</Button>
      <Button variant="link">link</Button>
    </Row>
  )
}

export function Sizes() {
  return (
    <Row label="Sizes (variant=default)">
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
    </Row>
  )
}

export function IconSizes() {
  return (
    <Row label="Icon sizes">
      <Button size="icon-xs" aria-label="Add"><PlusIcon /></Button>
      <Button size="icon-sm" aria-label="Add"><PlusIcon /></Button>
      <Button size="icon" aria-label="Add"><PlusIcon /></Button>
      <Button size="icon-lg" aria-label="Add"><PlusIcon /></Button>
    </Row>
  )
}

export function States() {
  return (
    <Row label="States">
      <Button>Default</Button>
      <Button className="outline-2 outline-offset-2 outline-ring">Focused</Button>
      <Button disabled>Disabled</Button>
      <Button disabled>
        <Spinner />
        Loading
      </Button>
    </Row>
  )
}

export function WithIcon() {
  return (
    <Row label="With icon">
      <Button>
        <MailIcon />
        Email
      </Button>
      <Button variant="outline">
        Send
        <SendIcon />
      </Button>
    </Row>
  )
}
