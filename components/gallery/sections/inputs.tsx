import { DemoRow, DemoStack } from "@/components/gallery/demo-kit"
import type { ComponentDemo } from "@/components/gallery/types"

import { Button } from "@/components/ui/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Spinner } from "@/components/ui/spinner"
import {
  BoldIcon,
  ItalicIcon,
  MailIcon,
  PlusIcon,
  SearchIcon,
  SendIcon,
  UnderlineIcon,
} from "lucide-react"

const buttonVariantList = [
  "default",
  "outline",
  "secondary",
  "ghost",
  "destructive",
  "link",
] as const

const inputs: ComponentDemo[] = [
  {
    slug: "button",
    name: "Button",
    description: "Every variant × size combination, plus disabled, loading and focus states.",
    render: () => (
      <DemoStack>
        <DemoRow label="Variants (size=default)">
          {buttonVariantList.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant}
            </Button>
          ))}
        </DemoRow>
        <DemoRow label="Sizes (variant=default)">
          <Button size="xs">Extra small</Button>
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
        </DemoRow>
        <DemoRow label="Icon sizes">
          <Button size="icon-xs" aria-label="Add">
            <PlusIcon />
          </Button>
          <Button size="icon-sm" aria-label="Add">
            <PlusIcon />
          </Button>
          <Button size="icon" aria-label="Add">
            <PlusIcon />
          </Button>
          <Button size="icon-lg" aria-label="Add">
            <PlusIcon />
          </Button>
        </DemoRow>
        <DemoRow label="States">
          <Button>Default</Button>
          <Button className="outline-2 outline-offset-2 outline-ring">
            Focused
          </Button>
          <Button disabled>Disabled</Button>
          <Button disabled>
            <Spinner />
            Loading
          </Button>
        </DemoRow>
        <DemoRow label="With icon">
          <Button>
            <MailIcon />
            Email
          </Button>
          <Button variant="outline">
            Send
            <SendIcon />
          </Button>
        </DemoRow>
      </DemoStack>
    ),
    code: `import { Button } from "@/components/ui/button"

<Button variant="default">Default</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="outline">Outline</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>

<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button size="icon" aria-label="Add"><PlusIcon /></Button>

<Button disabled>Disabled</Button>
<Button disabled><Spinner />Loading</Button>`,
  },
  {
    slug: "button-group",
    name: "Button Group",
    description: "Composes buttons, text and separators into one connected control.",
    render: () => (
      <DemoStack>
        <ButtonGroup>
          <Button variant="outline">Day</Button>
          <Button variant="outline">Week</Button>
          <Button variant="outline">Month</Button>
        </ButtonGroup>
        <ButtonGroup>
          <ButtonGroupText>https://</ButtonGroupText>
          <Input placeholder="example.com" className="rounded-l-none" />
        </ButtonGroup>
        <ButtonGroup>
          <Button variant="outline" size="icon">
            <BoldIcon />
          </Button>
          <ButtonGroupSeparator />
          <Button variant="outline" size="icon">
            <ItalicIcon />
          </Button>
          <Button variant="outline" size="icon">
            <UnderlineIcon />
          </Button>
        </ButtonGroup>
      </DemoStack>
    ),
    code: `import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"
import { Button } from "@/components/ui/button"

<ButtonGroup>
  <Button variant="outline">Day</Button>
  <Button variant="outline">Week</Button>
  <Button variant="outline">Month</Button>
</ButtonGroup>`,
  },
  {
    slug: "input",
    name: "Input",
    description: "Default, disabled and invalid states.",
    render: () => (
      <DemoStack>
        <DemoRow label="Default">
          <Input placeholder="Email address" className="max-w-64" />
        </DemoRow>
        <DemoRow label="Disabled">
          <Input placeholder="Disabled" disabled className="max-w-64" />
        </DemoRow>
        <DemoRow label="Invalid">
          <Input
            placeholder="Invalid"
            aria-invalid="true"
            defaultValue="not-an-email"
            className="max-w-64"
          />
        </DemoRow>
        <DemoRow label="File">
          <Input type="file" className="max-w-64" />
        </DemoRow>
      </DemoStack>
    ),
    code: `import { Input } from "@/components/ui/input"

<Input placeholder="Email address" />
<Input placeholder="Disabled" disabled />
<Input aria-invalid="true" defaultValue="not-an-email" />`,
  },
  {
    slug: "input-group",
    name: "Input Group",
    description: "Input paired with icons, text or buttons in a single control.",
    render: () => (
      <DemoStack>
        <InputGroup className="max-w-64">
          <InputGroupInput placeholder="Search..." />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
        <InputGroup className="max-w-64">
          <InputGroupInput placeholder="you@example.com" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label="Send">
              <SendIcon />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup className="max-w-64">
          <InputGroupAddon>
            <InputGroupText>$</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput placeholder="0.00" />
        </InputGroup>
      </DemoStack>
    ),
    code: `import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { SearchIcon } from "lucide-react"

<InputGroup>
  <InputGroupInput placeholder="Search..." />
  <InputGroupAddon>
    <SearchIcon />
  </InputGroupAddon>
</InputGroup>`,
  },
  {
    slug: "textarea",
    name: "Textarea",
    description: "Default and disabled states.",
    render: () => (
      <DemoStack>
        <Textarea placeholder="Write a message..." className="max-w-64" />
        <Textarea placeholder="Disabled" disabled className="max-w-64" />
      </DemoStack>
    ),
    code: `import { Textarea } from "@/components/ui/textarea"

<Textarea placeholder="Write a message..." />
<Textarea placeholder="Disabled" disabled />`,
  },
  {
    slug: "label",
    name: "Label",
    description: "Accessible label paired with a control.",
    render: () => (
      <DemoRow>
        <div className="flex items-center gap-2">
          <Checkbox id="gallery-label-checkbox" />
          <Label htmlFor="gallery-label-checkbox">Accept terms</Label>
        </div>
      </DemoRow>
    ),
    code: `import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

<div className="flex items-center gap-2">
  <Checkbox id="terms" />
  <Label htmlFor="terms">Accept terms</Label>
</div>`,
  },
  {
    slug: "field",
    name: "Field",
    description: "Structured label + control + description layout for forms.",
    render: () => (
      <Field className="max-w-72">
        <FieldLabel htmlFor="gallery-field-email">Email</FieldLabel>
        <FieldContent>
          <Input id="gallery-field-email" placeholder="you@example.com" />
          <FieldDescription>We&apos;ll never share your email.</FieldDescription>
        </FieldContent>
      </Field>
    ),
    code: `import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

<Field>
  <FieldLabel htmlFor="email">Email</FieldLabel>
  <FieldContent>
    <Input id="email" placeholder="you@example.com" />
    <FieldDescription>We'll never share your email.</FieldDescription>
  </FieldContent>
</Field>`,
  },
  {
    slug: "select",
    name: "Select",
    description: "Sizes and disabled state.",
    render: () => (
      <DemoStack>
        <DemoRow label="Sizes">
          <Select defaultValue="apple">
            <SelectTrigger size="sm" className="w-40">
              <SelectValue placeholder="Fruit" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Fruits</SelectLabel>
                <SelectItem value="apple">Apple</SelectItem>
                <SelectItem value="banana">Banana</SelectItem>
                <SelectItem value="grape">Grape</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <Select defaultValue="apple">
            <SelectTrigger size="default" className="w-40">
              <SelectValue placeholder="Fruit" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="banana">Banana</SelectItem>
              <SelectItem value="grape">Grape</SelectItem>
            </SelectContent>
          </Select>
        </DemoRow>
        <DemoRow label="Disabled">
          <Select disabled>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Disabled" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="a">A</SelectItem>
            </SelectContent>
          </Select>
        </DemoRow>
      </DemoStack>
    ),
    code: `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

<Select defaultValue="apple">
  <SelectTrigger className="w-40">
    <SelectValue placeholder="Fruit" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="apple">Apple</SelectItem>
    <SelectItem value="banana">Banana</SelectItem>
  </SelectContent>
</Select>`,
  },
  {
    slug: "native-select",
    name: "Native Select",
    description: "Browser-native <select>, styled to match the design system.",
    render: () => (
      <DemoRow label="Sizes">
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
      </DemoRow>
    ),
    code: `import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

<NativeSelect defaultValue="apple">
  <NativeSelectOption value="apple">Apple</NativeSelectOption>
  <NativeSelectOption value="banana">Banana</NativeSelectOption>
</NativeSelect>`,
  },
  {
    slug: "combobox",
    name: "Combobox",
    description: "Filterable select with search input.",
    render: () => (
      <Combobox items={[
        { value: "next", label: "Next.js" },
        { value: "svelte", label: "SvelteKit" },
        { value: "nuxt", label: "Nuxt.js" },
        { value: "remix", label: "Remix" },
      ]}>
        <ComboboxInput placeholder="Search framework..." className="w-56" />
        <ComboboxContent>
          <ComboboxEmpty>No results found.</ComboboxEmpty>
          <ComboboxList>
            {(item: { value: string; label: string }) => (
              <ComboboxItem key={item.value} value={item}>
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    ),
    code: `import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "svelte", label: "SvelteKit" },
]

<Combobox items={frameworks}>
  <ComboboxInput placeholder="Search framework..." />
  <ComboboxContent>
    <ComboboxEmpty>No results found.</ComboboxEmpty>
    <ComboboxList>
      {(item) => <ComboboxItem key={item.value} value={item}>{item.label}</ComboboxItem>}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`,
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    description: "Default, checked, disabled and disabled-checked states.",
    render: () => (
      <DemoRow>
        <Checkbox aria-label="Unchecked" />
        <Checkbox defaultChecked aria-label="Checked" />
        <Checkbox disabled aria-label="Disabled" />
        <Checkbox disabled defaultChecked aria-label="Disabled checked" />
      </DemoRow>
    ),
    code: `import { Checkbox } from "@/components/ui/checkbox"

<Checkbox />
<Checkbox defaultChecked />
<Checkbox disabled />`,
  },
  {
    slug: "radio-group",
    name: "Radio Group",
    description: "Mutually exclusive choices, with a disabled option.",
    render: () => (
      <RadioGroup defaultValue="comfortable" className="gap-3">
        <div className="flex items-center gap-2">
          <RadioGroupItem value="default" id="gallery-radio-default" />
          <Label htmlFor="gallery-radio-default">Default</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="comfortable" id="gallery-radio-comfortable" />
          <Label htmlFor="gallery-radio-comfortable">Comfortable</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="disabled" id="gallery-radio-disabled" disabled />
          <Label htmlFor="gallery-radio-disabled">Disabled</Label>
        </div>
      </RadioGroup>
    ),
    code: `import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

<RadioGroup defaultValue="comfortable">
  <div className="flex items-center gap-2">
    <RadioGroupItem value="default" id="r1" />
    <Label htmlFor="r1">Default</Label>
  </div>
  <div className="flex items-center gap-2">
    <RadioGroupItem value="comfortable" id="r2" />
    <Label htmlFor="r2">Comfortable</Label>
  </div>
</RadioGroup>`,
  },
  {
    slug: "switch",
    name: "Switch",
    description: "Sizes and disabled state.",
    render: () => (
      <DemoRow>
        <Switch size="sm" aria-label="Small" />
        <Switch aria-label="Default" defaultChecked />
        <Switch disabled aria-label="Disabled" />
      </DemoRow>
    ),
    code: `import { Switch } from "@/components/ui/switch"

<Switch />
<Switch defaultChecked />
<Switch disabled />`,
  },
  {
    slug: "slider",
    name: "Slider",
    description: "Single value, range and disabled sliders.",
    render: () => (
      <DemoStack>
        <Slider defaultValue={[40]} className="max-w-64" />
        <Slider defaultValue={[20, 60]} className="max-w-64" />
        <Slider defaultValue={[40]} disabled className="max-w-64" />
      </DemoStack>
    ),
    code: `import { Slider } from "@/components/ui/slider"

<Slider defaultValue={[40]} />
<Slider defaultValue={[20, 60]} />
<Slider defaultValue={[40]} disabled />`,
  },
  {
    slug: "toggle",
    name: "Toggle",
    description: "Variants, sizes and disabled state.",
    render: () => (
      <DemoStack>
        <DemoRow label="Variants">
          <Toggle aria-label="Bold">
            <BoldIcon />
          </Toggle>
          <Toggle variant="outline" aria-label="Italic">
            <ItalicIcon />
          </Toggle>
        </DemoRow>
        <DemoRow label="Sizes">
          <Toggle size="sm" aria-label="Bold">
            <BoldIcon />
          </Toggle>
          <Toggle size="default" aria-label="Bold">
            <BoldIcon />
          </Toggle>
          <Toggle size="lg" aria-label="Bold">
            <BoldIcon />
          </Toggle>
          <Toggle disabled aria-label="Disabled">
            <BoldIcon />
          </Toggle>
        </DemoRow>
      </DemoStack>
    ),
    code: `import { Toggle } from "@/components/ui/toggle"
import { BoldIcon } from "lucide-react"

<Toggle aria-label="Bold"><BoldIcon /></Toggle>
<Toggle variant="outline" aria-label="Italic"><ItalicIcon /></Toggle>`,
  },
  {
    slug: "toggle-group",
    name: "Toggle Group",
    description: "Grouped single- or multi-select toggle buttons.",
    render: () => (
      <DemoStack>
        <ToggleGroup variant="outline" defaultValue={["bold"]}>
          <ToggleGroupItem value="bold" aria-label="Bold">
            <BoldIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic">
            <ItalicIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Underline">
            <UnderlineIcon />
          </ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup multiple variant="outline" defaultValue={["bold", "italic"]}>
          <ToggleGroupItem value="bold" aria-label="Bold">
            <BoldIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic">
            <ItalicIcon />
          </ToggleGroupItem>
        </ToggleGroup>
      </DemoStack>
    ),
    code: `import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

<ToggleGroup variant="outline" defaultValue={["bold"]}>
  <ToggleGroupItem value="bold" aria-label="Bold"><BoldIcon /></ToggleGroupItem>
  <ToggleGroupItem value="italic" aria-label="Italic"><ItalicIcon /></ToggleGroupItem>
</ToggleGroup>

{/* multiple pressed items at once */}
<ToggleGroup multiple defaultValue={["bold", "italic"]}>...</ToggleGroup>`,
  },
  {
    slug: "input-otp",
    name: "Input OTP",
    description: "One-time-passcode input with grouped slots.",
    render: () => (
      <InputOTP maxLength={6}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
    ),
    code: `import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"

<InputOTP maxLength={6}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`,
  },
]

export { inputs }
