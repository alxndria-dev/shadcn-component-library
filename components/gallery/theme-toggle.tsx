"use client"

import * as React from "react"
import { useTheme } from "next-themes"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react"

const THEMES = [
  { value: "light", label: "Light", icon: SunIcon },
  { value: "dark", label: "Dark", icon: MoonIcon },
  { value: "system", label: "System", icon: MonitorIcon },
] as const

function noopSubscribe() {
  return () => {}
}

// The resolved theme differs between the server render and the first client
// paint (next-themes reads localStorage), so the toggle's pressed state is
// only known once we're safely past hydration.
function useMounted() {
  return React.useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  )
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const mounted = useMounted()

  return (
    <ToggleGroup
      variant="outline"
      value={mounted && theme ? [theme] : []}
      onValueChange={(value) => {
        const next = value[0]
        if (next) setTheme(next)
      }}
      aria-label="Toggle theme"
    >
      {THEMES.map(({ value, label, icon: Icon }) => (
        <ToggleGroupItem key={value} value={value} aria-label={label} size="sm">
          <Icon />
          <span className="hidden sm:inline">{label}</span>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export { ThemeToggle }
