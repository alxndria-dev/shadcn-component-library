import { Checkbox, Input, Label } from "component-library"

export function WithCheckbox() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="ds-label-checkbox" />
      <Label htmlFor="ds-label-checkbox">Accept terms</Label>
    </div>
  )
}

export function WithInput() {
  return (
    <div className="flex flex-col gap-2 w-64">
      <Label htmlFor="ds-label-email">Email</Label>
      <Input id="ds-label-email" type="email" placeholder="you@example.com" />
    </div>
  )
}
