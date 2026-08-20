"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import type { GalleryCategory } from "@/components/gallery/types"

function GalleryNav({ categories }: { categories: GalleryCategory[] }) {
  const [activeSlug, setActiveSlug] = React.useState<string | null>(null)

  React.useEffect(() => {
    const targets = categories
      .flatMap((category) => category.components)
      .map((component) => document.getElementById(component.slug))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        if (visible[0]) {
          setActiveSlug(visible[0].target.id)
        }
      },
      { rootMargin: "-96px 0px -70% 0px", threshold: 0 }
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [categories])

  return (
    <nav
      aria-label="Component catalog"
      className="flex max-h-[calc(100svh-6rem)] w-56 shrink-0 flex-col gap-6 overflow-y-auto pr-2 pb-8"
    >
      {categories.map((category) => (
        <div key={category.slug} className="flex flex-col gap-1">
          <a
            href={`#${category.slug}`}
            className="mb-1 px-2 text-xs font-semibold tracking-wide text-foreground uppercase"
          >
            {category.title}
          </a>
          {category.components.map((component) => (
            <a
              key={component.slug}
              href={`#${component.slug}`}
              className={cn(
                "rounded-md px-2 py-1 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                activeSlug === component.slug &&
                  "bg-muted font-medium text-foreground"
              )}
            >
              {component.name}
            </a>
          ))}
        </div>
      ))}
    </nav>
  )
}

export { GalleryNav }
