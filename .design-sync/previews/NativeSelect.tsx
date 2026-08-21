import { NativeSelect, NativeSelectOption } from "component-library"

export function Sizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <NativeSelect defaultValue="apple" size="sm">
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
      </NativeSelect>
      <NativeSelect defaultValue="apple">
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
      </NativeSelect>
      <NativeSelect disabled defaultValue="apple">
        <NativeSelectOption value="apple">Disabled</NativeSelectOption>
      </NativeSelect>
    </div>
  )
}
