import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "component-library"

const colors = [
  "oklch(0.7 0.15 250)",
  "oklch(0.75 0.16 140)",
  "oklch(0.78 0.17 60)",
  "oklch(0.72 0.18 20)",
]

export function Default() {
  return (
    <div className="w-64">
      <Carousel opts={{ loop: true }}>
        <CarouselContent>
          {colors.map((color, i) => (
            <CarouselItem key={color}>
              <div
                className="flex aspect-square items-center justify-center rounded-md text-2xl font-semibold text-white"
                style={{ backgroundColor: color }}
              >
                Slide {i + 1}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious style={{ left: "0.5rem", right: "auto" }} />
        <CarouselNext style={{ right: "0.5rem", left: "auto" }} />
      </Carousel>
    </div>
  )
}
