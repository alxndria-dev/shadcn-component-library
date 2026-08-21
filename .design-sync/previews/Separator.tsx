import { Separator } from "component-library"

export function Horizontal() {
  return (
    <div className="flex flex-col gap-2 text-sm w-48">
      <span>Above</span>
      <Separator />
      <span>Below</span>
    </div>
  )
}

export function Vertical() {
  return (
    <div className="flex h-8 items-center gap-2 text-sm">
      <span>Left</span>
      <Separator orientation="vertical" />
      <span>Right</span>
    </div>
  )
}
