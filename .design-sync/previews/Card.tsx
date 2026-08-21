import {
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "component-library"

export function Default() {
  return (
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
  )
}

export function Compact() {
  return (
    <Card size="sm" className="w-64">
      <CardHeader>
        <CardTitle>Storage almost full</CardTitle>
        <CardDescription>82% of 10 GB used</CardDescription>
      </CardHeader>
      <CardFooter>
        <Button size="sm" variant="outline">
          Manage storage
        </Button>
      </CardFooter>
    </Card>
  )
}
