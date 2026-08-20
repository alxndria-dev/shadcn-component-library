import { CodeBlock } from "@/components/gallery/code-block"
import type { ComponentDemo, GalleryCategory } from "@/components/gallery/types"

function ComponentShowcase({ component }: { component: ComponentDemo }) {
  return (
    <section
      id={component.slug}
      className="scroll-mt-24 border-b border-border pb-10 last:border-b-0"
    >
      <div className="mb-4 flex flex-col gap-1">
        <h3 className="font-heading text-lg font-medium">{component.name}</h3>
        {component.description && (
          <p className="text-sm text-muted-foreground">
            {component.description}
          </p>
        )}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-5 rounded-xl border border-border bg-card p-6">
          {component.render()}
        </div>
        <CodeBlock code={component.code} />
      </div>
    </section>
  )
}

function CategorySection({ category }: { category: GalleryCategory }) {
  return (
    <section id={category.slug} className="scroll-mt-24">
      <div className="mb-6 flex flex-col gap-1 border-b border-border pb-4">
        <h2 className="font-heading text-2xl font-semibold">
          {category.title}
        </h2>
        <p className="text-sm text-muted-foreground">{category.description}</p>
      </div>
      <div className="flex flex-col gap-10">
        {category.components.map((component) => (
          <ComponentShowcase key={component.slug} component={component} />
        ))}
      </div>
    </section>
  )
}

export { CategorySection, ComponentShowcase }
