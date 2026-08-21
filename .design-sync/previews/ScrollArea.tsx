import { ScrollArea } from "component-library"

export function Default() {
  const notifications = [
    "Sarah commented on your PR",
    "New release: v2.4.0 is live",
    "Weekly digest is ready",
    "3 people starred your repo",
    "Build passed on main",
    "Marcus requested a review",
    "Deploy to production succeeded",
    "2 new issues assigned to you",
    "Your invoice for August is ready",
    "Team standup notes updated",
    "New comment on design doc",
    "CI pipeline finished in 4m12s",
  ]
  return (
    <ScrollArea
      className="w-72 rounded-md border border-border"
      style={{ height: "14rem" }}
    >
      <div className="flex flex-col gap-1 p-4">
        <h4 className="mb-2 text-sm font-medium">Notifications</h4>
        {notifications.map((note) => (
          <div
            key={note}
            className="border-b border-border py-2 text-sm last:border-0"
          >
            {note}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}

export function TeamList() {
  const members = [
    { name: "Amara Okafor", role: "Product Design" },
    { name: "Liam Chen", role: "Frontend Engineering" },
    { name: "Priya Nair", role: "Backend Engineering" },
    { name: "Diego Torres", role: "Product Management" },
    { name: "Freya Lindqvist", role: "QA & Release" },
    { name: "Noah Bennett", role: "DevOps" },
    { name: "Hana Sato", role: "Data Science" },
  ]
  return (
    <ScrollArea className="h-48 w-64 rounded-md border border-border">
      <div className="flex flex-col gap-3 p-4">
        {members.map((m) => (
          <div key={m.name} className="flex flex-col">
            <span className="text-sm font-medium">{m.name}</span>
            <span className="text-xs text-muted-foreground">{m.role}</span>
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
