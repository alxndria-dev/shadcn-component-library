import {
  Button,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "component-library"

export function Default() {
  return (
    <HoverCard defaultOpen>
      <HoverCardTrigger render={<Button variant="link">@shadcn</Button>} />
      <HoverCardContent>
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium">@shadcn</p>
          <p className="text-sm text-muted-foreground">
            Building components since 2023.
          </p>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
