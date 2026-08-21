import { DirectionProvider, Slider } from "component-library"

export function Default() {
  return (
    <div className="flex w-72 flex-col gap-8">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          direction: ltr
        </span>
        <div dir="ltr">
          <DirectionProvider direction="ltr">
            <Slider defaultValue={[30]} />
          </DirectionProvider>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          direction: rtl
        </span>
        <div dir="rtl">
          <DirectionProvider direction="rtl">
            <Slider defaultValue={[30]} />
          </DirectionProvider>
        </div>
      </div>
    </div>
  )
}
