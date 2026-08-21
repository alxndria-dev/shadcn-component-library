import {
  Button,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "component-library"

export function Right() {
  return (
    <Sheet defaultOpen>
      <SheetTrigger render={<Button variant="outline">Right</Button>} />
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>
            Make changes to your profile here.
          </SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <Button variant="outline">Close</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export function Bottom() {
  return (
    <Sheet defaultOpen>
      <SheetTrigger render={<Button variant="outline">Bottom</Button>} />
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>Notifications</SheetTitle>
          <SheetDescription>You&apos;re all caught up.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  )
}
