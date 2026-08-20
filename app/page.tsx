"use client"

import { categories } from "@/components/gallery/registry"
import { GalleryNav } from "@/components/gallery/nav"
import { CategorySection } from "@/components/gallery/showcase-section"
import { ThemeToggle } from "@/components/gallery/theme-toggle"
import { Toaster } from "@/components/ui/toast"

export default function Page() {
  const componentCount = categories.reduce(
    (total, category) => total + category.components.length,
    0
  )

  return (
    <div className="min-h-svh bg-background">
      <header className="sticky top-0 z-40 flex items-center justify-between gap-4 border-b border-border bg-background/95 px-6 py-3 backdrop-blur-sm supports-backdrop-filter:bg-background/80">
        <div className="flex flex-col">
          <h1 className="font-heading text-base font-semibold">
            Component Gallery
          </h1>
          <p className="text-xs text-muted-foreground">
            {componentCount} components from components/ui, all variants and states
          </p>
        </div>
        <ThemeToggle />
      </header>

      <div className="mx-auto flex max-w-7xl gap-8 px-6 py-8">
        <div className="hidden shrink-0 lg:block">
          <div className="sticky top-20">
            <GalleryNav categories={categories} />
          </div>
        </div>

        <main className="flex min-w-0 flex-1 flex-col gap-16">
          {categories.map((category) => (
            <CategorySection key={category.slug} category={category} />
          ))}
        </main>
      </div>

      <Toaster />
    </div>
  )
}
