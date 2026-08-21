import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "component-library"

export function Default() {
  return (
    <BubbleGroup className="w-72">
      <Bubble variant="muted">
        <BubbleContent>Hey, how&apos;s the launch prep going?</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>On track — shipping the gallery today.</BubbleContent>
      </Bubble>
    </BubbleGroup>
  )
}

export function Variants() {
  return (
    <div className="flex w-72 flex-col gap-2">
      <Bubble variant="default">
        <BubbleContent>default</BubbleContent>
      </Bubble>
      <Bubble variant="secondary">
        <BubbleContent>secondary</BubbleContent>
      </Bubble>
      <Bubble variant="muted">
        <BubbleContent>muted</BubbleContent>
      </Bubble>
      <Bubble variant="tinted">
        <BubbleContent>tinted</BubbleContent>
      </Bubble>
      <Bubble variant="outline">
        <BubbleContent>outline</BubbleContent>
      </Bubble>
      <Bubble variant="ghost">
        <BubbleContent>ghost</BubbleContent>
      </Bubble>
      <Bubble variant="destructive">
        <BubbleContent>destructive</BubbleContent>
      </Bubble>
    </div>
  )
}

export function WithReactions() {
  return (
    <div className="flex w-72 justify-end pb-3">
      <Bubble align="end">
        <BubbleContent>Nice work, team! 🎉</BubbleContent>
        <BubbleReactions>👍 2</BubbleReactions>
      </Bubble>
    </div>
  )
}
