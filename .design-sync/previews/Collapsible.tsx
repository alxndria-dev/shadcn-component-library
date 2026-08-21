import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "component-library"

const ChevronsUpDownIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="m7 15 5 5 5-5" />
    <path d="m7 9 5-5 5 5" />
  </svg>
)

export function Default() {
  return (
    <Collapsible defaultOpen className="w-72">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium">
          @peduarte starred 3 repositories
        </span>
        <CollapsibleTrigger
          render={
            <Button variant="ghost" size="icon-sm">
              <ChevronsUpDownIcon />
            </Button>
          }
        />
      </div>
      <div className="rounded-md border border-border px-4 py-2 font-mono text-sm">
        @base-ui/react
      </div>
      <CollapsibleContent className="flex flex-col gap-2">
        <div className="rounded-md border border-border px-4 py-2 font-mono text-sm">
          @radix-ui/colors
        </div>
        <div className="rounded-md border border-border px-4 py-2 font-mono text-sm">
          @stitches/react
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}

export function Closed() {
  return (
    <Collapsible className="w-72">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium">Advanced options</span>
        <CollapsibleTrigger render={<Button variant="outline" size="sm">Show</Button>} />
      </div>
      <CollapsibleContent className="flex flex-col gap-2 pt-2">
        <div className="rounded-md border border-border px-4 py-2 text-sm text-muted-foreground">
          Enable experimental features for this workspace.
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
