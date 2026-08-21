## Using this design system

This is shadcn/ui, built on Tailwind CSS v4 + Base UI primitives (not
Radix). There is **no provider/root wrapper required** — components read
their styling purely from CSS custom properties + Tailwind utility
classes, so `<Button>`, `<Card>`, etc. work standalone. The one exception:
wrap the page root in a `<DirectionProvider dir="ltr">` only if you need
RTL behavior — everything else needs nothing.

**Dark mode** is a single ancestor class, not a provider: add `dark` to
`<html>` or any container and every token below flips automatically
(`.dark { --background: ...; ... }` in `styles.css`). No JS/context
needed to preview both themes — toggle the class.

### Styling idiom: Tailwind utilities over CSS custom properties

Never invent raw hex/oklch colors or arbitrary spacing. Every surface,
text, and border color is a Tailwind utility backed by a `--token` in
`styles.css`'s `@theme`:

| Purpose | Classes |
|---|---|
| Page/app surface | `bg-background text-foreground` |
| Raised surface (card, popover, dialog) | `bg-card text-card-foreground` / `bg-popover text-popover-foreground` |
| Primary action | `bg-primary text-primary-foreground` |
| Secondary action | `bg-secondary text-secondary-foreground` |
| Low-emphasis fill/text | `bg-muted text-muted-foreground` |
| Destructive/error | `bg-destructive` (paired with white/`-foreground` text) |
| Borders, dividers, input outlines | `border-border`, `border-input` |
| Focus rings | `ring-ring` |
| Sidebar-specific surfaces | `bg-sidebar`, `text-sidebar-foreground`, `border-sidebar-border` |
| Chart series colors | `var(--chart-1)` … `var(--chart-5)` (5-color categorical scale; `ChartContainer`/`ChartStyle` project these onto `--color-<key>` per series — read a chart's own `chartConfig` rather than hardcoding chart-N) |

Radius is a scale, not a raw value: `rounded-sm/md/lg/xl/2xl/4xl`, all
derived from one `--radius` var — use the scale name, never `rounded-[Npx]`.

**Important caveat — only classes already compiled into `_ds_bundle.css`
render.** This DS's CSS isn't a live Tailwind compiler; it's a pre-built
stylesheet snapshotted from the real app, containing only the utility
classes that app happens to use. A plausible-looking class that was never
used there (seen so far: `bg-accent`, `text-accent-foreground`,
`bg-sidebar-accent`, `rounded-3xl` — this is a snapshot, not an exhaustive
denylist) silently renders as if the class weren't applied — no error. If
a design needs an accent/hover surface or a radius step not listed above,
use an inline style reading the underlying token instead of guessing a
utility class, e.g. `style={{ backgroundColor: "var(--accent)" }}`. Every
`--token` in the tables above and in `styles.css` is always safe to read
this way even when its Tailwind utility isn't compiled in.

### Where the truth lives

- `_ds_bundle.css` (imported by `styles.css`) is the compiled Tailwind
  output — every class above is real and present there; grep it before
  trusting an unfamiliar utility.
- `styles.css` `:root` / `.dark` blocks are the token source of truth for
  exact values per theme.
- Each component's `<Name>.prompt.md` documents its own props; the props
  interface in `<Name>.d.ts` is the authoritative API (this is shadcn: many
  components spread `...props` onto a native element, so native HTML
  attributes usually work too).

### Composition notes

- Slotting a custom element into a trigger/anchor uses a `render` prop
  (Base UI), not `asChild`: `<DialogTrigger render={<Button variant="outline">Open</Button>} />`.
  Radix `asChild` idioms **will not compile**.
- Menu labels (`DropdownMenuLabel`, `ContextMenuLabel`, `MenubarLabel`) must
  be nested in a `<*Group>` (or `<*RadioGroup>` for a radio-labeled set) — a
  bare `<DropdownMenuLabel>` sibling throws.
- Components composed of parts (`Card` + `CardHeader`/`CardContent`, `Tabs`
  + `TabsList`/`TabsTrigger`/`TabsContent`, `Sidebar` + its many
  `Sidebar*` parts) are the intended usage — don't flatten them into a
  single element.

### Idiomatic example

```tsx
<Card className="w-80">
  <CardHeader>
    <CardTitle>Update your profile</CardTitle>
    <CardDescription>Change your name and email address.</CardDescription>
  </CardHeader>
  <CardContent className="flex flex-col gap-4">
    <Field>
      <FieldLabel htmlFor="name">Name</FieldLabel>
      <Input id="name" defaultValue="Jamie Chen" />
    </Field>
  </CardContent>
  <CardFooter className="justify-end gap-2">
    <Button variant="outline">Cancel</Button>
    <Button>Save changes</Button>
  </CardFooter>
</Card>
```
