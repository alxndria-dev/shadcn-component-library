import { DemoStack } from "@/components/gallery/demo-kit"
import type { ComponentDemo } from "@/components/gallery/types"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

const layout: ComponentDemo[] = [
  {
    slug: "card",
    name: "Card",
    description: "Default and compact (sm) sizes.",
    render: () => (
      <Card className="w-72">
        <CardHeader>
          <CardTitle>Create project</CardTitle>
          <CardDescription>Deploy your new project in one click.</CardDescription>
          <CardAction>
            <Button variant="ghost" size="sm">
              Skip
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Choose a template to get started.
          </p>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline">Cancel</Button>
          <Button>Deploy</Button>
        </CardFooter>
      </Card>
    ),
    code: `import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Create project</CardTitle>
    <CardDescription>Deploy your new project in one click.</CardDescription>
    <CardAction><Button variant="ghost" size="sm">Skip</Button></CardAction>
  </CardHeader>
  <CardContent>Choose a template to get started.</CardContent>
  <CardFooter className="justify-end gap-2">
    <Button variant="outline">Cancel</Button>
    <Button>Deploy</Button>
  </CardFooter>
</Card>`,
  },
  {
    slug: "separator",
    name: "Separator",
    description: "Horizontal and vertical orientation.",
    render: () => (
      <DemoStack>
        <div className="flex flex-col gap-2 text-sm">
          <span>Above</span>
          <Separator />
          <span>Below</span>
        </div>
        <div className="flex h-8 items-center gap-2 text-sm">
          <span>Left</span>
          <Separator orientation="vertical" />
          <span>Right</span>
        </div>
      </DemoStack>
    ),
    code: `import { Separator } from "@/components/ui/separator"

<Separator />
<Separator orientation="vertical" />`,
  },
  {
    slug: "aspect-ratio",
    name: "Aspect Ratio",
    description: "Constrains content to a fixed width/height ratio.",
    render: () => (
      <AspectRatio
        ratio={16 / 9}
        className="w-64 overflow-hidden rounded-md bg-muted"
      >
        <div className="flex size-full items-center justify-center text-sm text-muted-foreground">
          16 / 9
        </div>
      </AspectRatio>
    ),
    code: `import { AspectRatio } from "@/components/ui/aspect-ratio"

<AspectRatio ratio={16 / 9} className="overflow-hidden rounded-md bg-muted">
  <img src="..." className="size-full object-cover" />
</AspectRatio>`,
  },
  {
    slug: "scroll-area",
    name: "Scroll Area",
    description: "Custom, cross-browser scrollbar styling.",
    render: () => (
      <ScrollArea className="h-40 w-56 rounded-md border border-border">
        <div className="flex flex-col gap-2 p-4 text-sm">
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i}>Item {i + 1}</div>
          ))}
        </div>
      </ScrollArea>
    ),
    code: `import { ScrollArea } from "@/components/ui/scroll-area"

<ScrollArea className="h-40 w-56 rounded-md border">
  <div className="flex flex-col gap-2 p-4">
    {items.map((item) => <div key={item}>{item}</div>)}
  </div>
</ScrollArea>`,
  },
  {
    slug: "resizable",
    name: "Resizable",
    description: "Drag to resize adjacent panels.",
    render: () => (
      <ResizablePanelGroup
        orientation="horizontal"
        className="h-32 w-72 rounded-md border border-border"
      >
        <ResizablePanel defaultSize={50}>
          <div className="flex size-full items-center justify-center text-sm">
            One
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={50}>
          <div className="flex size-full items-center justify-center text-sm">
            Two
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    ),
    code: `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

<ResizablePanelGroup orientation="horizontal">
  <ResizablePanel defaultSize={50}>One</ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={50}>Two</ResizablePanel>
</ResizablePanelGroup>`,
  },
]

export { layout }
