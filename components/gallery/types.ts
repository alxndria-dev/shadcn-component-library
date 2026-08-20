import type { ReactNode } from "react"

export type ComponentDemo = {
  /** Anchor id, e.g. "button". Must be unique across the whole gallery. */
  slug: string
  name: string
  description?: string
  code: string
  render: () => ReactNode
}

export type GalleryCategory = {
  slug: string
  title: string
  description: string
  components: ComponentDemo[]
}
