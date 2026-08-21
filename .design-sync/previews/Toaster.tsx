import * as React from "react"
import { Toaster, toast } from "component-library"

export function Default() {
  React.useEffect(() => {
    toast.add({
      title: "Message sent",
      description: "Your message was delivered.",
      type: "success",
    })
    toast.add({
      title: "Syncing…",
      description: "Uploading your changes.",
      type: "loading",
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div className="relative h-64 w-96">
      <Toaster />
    </div>
  )
}
