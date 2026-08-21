import { Switch } from "component-library"

export function Sizes() {
  return (
    <div className="flex items-center gap-3">
      <Switch size="sm" aria-label="Small" />
      <Switch aria-label="Default" defaultChecked />
      <Switch disabled aria-label="Disabled" />
    </div>
  )
}
