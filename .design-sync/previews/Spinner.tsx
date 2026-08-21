import { Button, Spinner } from "component-library"

export function Default() {
  return (
    <div className="flex items-center gap-4">
      <Spinner />
      <Spinner className="size-6" />
      <Button disabled>
        <Spinner />
        Please wait
      </Button>
    </div>
  )
}
