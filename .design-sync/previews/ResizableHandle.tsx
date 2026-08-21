import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "component-library"

export function WithHandle() {
  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="h-32 w-72 rounded-md border border-border"
    >
      <ResizablePanel defaultSize={50}>
        <div className="flex size-full items-center justify-center text-sm">
          Explorer
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={50}>
        <div className="flex size-full items-center justify-center bg-muted text-sm">
          Editor
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}

export function Bare() {
  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="h-32 w-72 rounded-md border border-border"
    >
      <ResizablePanel defaultSize={50}>
        <div className="flex size-full items-center justify-center text-sm">
          Explorer
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={50}>
        <div className="flex size-full items-center justify-center bg-muted text-sm">
          Editor
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}

export function VerticalOrientation() {
  return (
    <ResizablePanelGroup
      orientation="vertical"
      className="w-64 rounded-md border border-border"
      style={{ height: "14rem" }}
    >
      <ResizablePanel defaultSize={50}>
        <div className="flex size-full items-center justify-center text-sm">
          Preview
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={50}>
        <div className="flex size-full items-center justify-center bg-muted text-sm">
          Console
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}
