import { Textarea } from "component-library"

export function Default() {
  return <Textarea placeholder="Write a message..." className="max-w-64" />
}

export function Disabled() {
  return <Textarea placeholder="Disabled" disabled className="max-w-64" />
}

export function WithValue() {
  return (
    <Textarea
      defaultValue="Thanks for the update — this looks great, ship it."
      className="max-w-64"
    />
  )
}
