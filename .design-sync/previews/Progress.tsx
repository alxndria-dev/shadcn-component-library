import { Progress } from "component-library"

export function Default() {
  return (
    <div className="flex w-64 flex-col gap-4">
      <Progress value={33} />
      <Progress value={66} />
      <Progress value={100} />
    </div>
  )
}
