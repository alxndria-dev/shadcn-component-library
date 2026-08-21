import { Tabs, TabsContent, TabsList, TabsTrigger } from "component-library"

export function Default() {
  return (
    <Tabs defaultValue="account" className="w-72">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="team">Team</TabsTrigger>
      </TabsList>
      <TabsContent value="account" className="text-sm text-muted-foreground">
        Update your name, email, and public profile information.
      </TabsContent>
      <TabsContent value="password" className="text-sm text-muted-foreground">
        Change your password and manage two-factor authentication.
      </TabsContent>
      <TabsContent value="team" className="text-sm text-muted-foreground">
        Invite teammates and manage their roles.
      </TabsContent>
    </Tabs>
  )
}

export function Line() {
  return (
    <Tabs defaultValue="overview" className="w-72">
      <TabsList variant="line">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="reports">Reports</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="text-sm text-muted-foreground">
        A snapshot of activity across your workspace.
      </TabsContent>
      <TabsContent value="analytics" className="text-sm text-muted-foreground">
        Traffic and engagement trends over the last 30 days.
      </TabsContent>
      <TabsContent value="reports" className="text-sm text-muted-foreground">
        Download scheduled reports as CSV or PDF.
      </TabsContent>
    </Tabs>
  )
}

export function Vertical() {
  return (
    <Tabs
      defaultValue="general"
      orientation="vertical"
      style={{ width: "24rem" }}
    >
      <TabsList>
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
      </TabsList>
      <TabsContent value="general" className="text-sm text-muted-foreground">
        Basic workspace settings and preferences.
      </TabsContent>
      <TabsContent value="security" className="text-sm text-muted-foreground">
        Manage sign-in methods and active sessions.
      </TabsContent>
      <TabsContent value="billing" className="text-sm text-muted-foreground">
        View invoices and update your payment method.
      </TabsContent>
    </Tabs>
  )
}
