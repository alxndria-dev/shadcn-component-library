import { DemoRow, DemoStack } from "@/components/gallery/demo-kit"
import type { ComponentDemo } from "@/components/gallery/types"

import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { toast } from "@/components/ui/toast"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { AlertCircleIcon, CheckCircle2Icon } from "lucide-react"

const feedback: ComponentDemo[] = [
  {
    slug: "alert",
    name: "Alert",
    description: "Default and destructive variants.",
    render: () => (
      <DemoStack>
        <Alert>
          <CheckCircle2Icon />
          <AlertTitle>Success! Your changes have been saved.</AlertTitle>
          <AlertDescription>
            This is an alert with an icon and description.
          </AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <AlertCircleIcon />
          <AlertTitle>Unable to process your payment.</AlertTitle>
          <AlertDescription>
            Please verify your billing information and try again.
          </AlertDescription>
        </Alert>
      </DemoStack>
    ),
    code: `import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

<Alert>
  <CheckCircle2Icon />
  <AlertTitle>Success! Your changes have been saved.</AlertTitle>
  <AlertDescription>This is an alert with an icon and description.</AlertDescription>
</Alert>

<Alert variant="destructive">
  <AlertCircleIcon />
  <AlertTitle>Unable to process your payment.</AlertTitle>
</Alert>`,
  },
  {
    slug: "badge",
    name: "Badge",
    description: "All variants.",
    render: () => (
      <DemoRow>
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="destructive">Destructive</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="ghost">Ghost</Badge>
        <Badge variant="link">Link</Badge>
      </DemoRow>
    ),
    code: `import { Badge } from "@/components/ui/badge"

<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="outline">Outline</Badge>`,
  },
  {
    slug: "toast",
    name: "Toast",
    description: "Transient notifications. Requires a <Toaster /> mounted once at the app root.",
    render: () => (
      <DemoRow>
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              title: "Event created",
              description: "Sunday, July 6th at 4:00pm",
            })
          }
        >
          Show toast
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              title: "Something went wrong",
              description: "Could not save your changes.",
              type: "error",
            })
          }
        >
          Show error toast
        </Button>
      </DemoRow>
    ),
    code: `import { toast, Toaster } from "@/components/ui/toast"

// once, near the root of the app
<Toaster />

// anywhere else
<Button onClick={() => toast.add({ title: "Event created", description: "Sunday, July 6th at 4:00pm" })}>
  Show toast
</Button>`,
  },
  {
    slug: "progress",
    name: "Progress",
    description: "Determinate progress bar.",
    render: () => (
      <DemoStack>
        <Progress value={33} className="max-w-64" />
        <Progress value={66} className="max-w-64" />
        <Progress value={100} className="max-w-64" />
      </DemoStack>
    ),
    code: `import { Progress } from "@/components/ui/progress"

<Progress value={33} />`,
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    description: "Placeholder while content is loading.",
    render: () => (
      <div className="flex items-center gap-4">
        <Skeleton className="size-10 rounded-full" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-4 w-28" />
        </div>
      </div>
    ),
    code: `import { Skeleton } from "@/components/ui/skeleton"

<div className="flex items-center gap-4">
  <Skeleton className="size-10 rounded-full" />
  <div className="flex flex-col gap-2">
    <Skeleton className="h-4 w-40" />
    <Skeleton className="h-4 w-28" />
  </div>
</div>`,
  },
  {
    slug: "spinner",
    name: "Spinner",
    description: "Loading indicator, composable with buttons and text.",
    render: () => (
      <DemoRow>
        <Spinner />
        <Spinner className="size-6" />
        <Button disabled>
          <Spinner />
          Please wait
        </Button>
      </DemoRow>
    ),
    code: `import { Spinner } from "@/components/ui/spinner"

<Spinner />
<Button disabled><Spinner />Please wait</Button>`,
  },
]

export { feedback }
