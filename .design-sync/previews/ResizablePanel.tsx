import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "component-library"

export function Default() {
  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="h-40 rounded-md border border-border"
      style={{ width: "20rem" }}
    >
      <ResizablePanel defaultSize={30} minSize={20}>
        <div className="flex size-full items-center justify-center bg-muted text-sm">
          Sidebar
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={70}>
        <div className="flex size-full items-center justify-center text-sm">
          Editor
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}

export function ThreePanel() {
  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="h-40 rounded-md border border-border"
      style={{ width: "24rem" }}
    >
      <ResizablePanel defaultSize={25} minSize={15}>
        <div className="flex size-full items-center justify-center bg-muted text-sm">
          Files
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={50}>
        <div className="flex size-full items-center justify-center text-sm">
          Editor
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={25} minSize={15}>
        <div className="flex size-full items-center justify-center bg-muted text-sm">
          Preview
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}

export function Vertical() {
  return (
    <ResizablePanelGroup
      orientation="vertical"
      className="w-72 rounded-md border border-border"
      style={{ height: "16rem" }}
    >
      <ResizablePanel defaultSize={40}>
        <div className="flex size-full items-center justify-center text-sm">
          Console output
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={60}>
        <div className="flex size-full items-center justify-center bg-muted text-sm">
          Terminal
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}
