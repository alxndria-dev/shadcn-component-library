import type { GalleryCategory } from "@/components/gallery/types"
import { inputs } from "@/components/gallery/sections/inputs"
import { overlays } from "@/components/gallery/sections/overlays"
import { navigation } from "@/components/gallery/sections/navigation"
import { feedback } from "@/components/gallery/sections/feedback"
import { layout } from "@/components/gallery/sections/layout"
import { dataDisplay } from "@/components/gallery/sections/data-display"
import { chatKit } from "@/components/gallery/sections/chat-kit"

// To add a new component: open the relevant sections/*.tsx file (or add a new
// one and register it below) and push a `ComponentDemo` object — { slug,
// name, description, code, render } — into its exported array. No other
// wiring is required: the nav, anchors and layout are all generated from
// this list.
const categories: GalleryCategory[] = [
  {
    slug: "inputs-and-forms",
    title: "Inputs & Forms",
    description: "Controls for capturing and editing user input.",
    components: inputs,
  },
  {
    slug: "overlays",
    title: "Overlays",
    description: "Dialogs, menus and floating panels layered above the page.",
    components: overlays,
  },
  {
    slug: "navigation",
    title: "Navigation",
    description: "Wayfinding: tabs, menus and paged content.",
    components: navigation,
  },
  {
    slug: "feedback",
    title: "Feedback",
    description: "Status, progress and transient notifications.",
    components: feedback,
  },
  {
    slug: "layout",
    title: "Layout",
    description: "Structural building blocks for arranging content.",
    components: layout,
  },
  {
    slug: "data-display",
    title: "Data Display",
    description: "Presenting structured data, media and people.",
    components: dataDisplay,
  },
  {
    slug: "chat-kit",
    title: "Chat & Composite",
    description:
      "Higher-level building blocks for conversational and AI-assistant interfaces (auto-discovered — not in the original request, but installed in components/ui).",
    components: chatKit,
  },
]

export { categories }
