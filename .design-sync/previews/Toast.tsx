import * as React from "react"
import { Toaster, toast } from "component-library"

export function Default() {
  React.useEffect(() => {
    toast.add({
      title: "Event created",
      description: "Sunday, July 6th at 4:00pm",
    })
    toast.add({
      title: "Something went wrong",
      description: "Could not save your changes.",
      type: "error",
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div className="relative h-64 w-96">
      <Toaster />
    </div>
  )
}
