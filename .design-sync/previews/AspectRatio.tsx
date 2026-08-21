import { AspectRatio } from "component-library"

export function Default() {
  return (
    <AspectRatio
      ratio={16 / 9}
      className="w-64 overflow-hidden rounded-md bg-muted"
    >
      <div className="flex size-full items-center justify-center text-sm text-muted-foreground">
        16 / 9
      </div>
    </AspectRatio>
  )
}

export function Square() {
  return (
    <AspectRatio
      ratio={1}
      className="w-40 overflow-hidden rounded-md bg-muted"
    >
      <div className="flex size-full items-center justify-center text-sm text-muted-foreground">
        1 / 1
      </div>
    </AspectRatio>
  )
}
