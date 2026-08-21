import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldGroup,
  FieldSeparator,
  Input,
  Checkbox,
} from "component-library"

export function Default() {
  return (
    <Field className="max-w-72">
      <FieldLabel htmlFor="field-email">Email</FieldLabel>
      <FieldContent>
        <Input id="field-email" placeholder="you@example.com" />
        <FieldDescription>We&apos;ll never share your email.</FieldDescription>
      </FieldContent>
    </Field>
  )
}

export function Group() {
  return (
    <FieldGroup className="max-w-72">
      <Field>
        <FieldLabel htmlFor="field-name">Name</FieldLabel>
        <FieldContent>
          <Input id="field-name" placeholder="Jane Doe" />
        </FieldContent>
      </Field>
      <FieldSeparator>or</FieldSeparator>
      <FieldLabel htmlFor="field-terms">
        <Field orientation="horizontal">
          <Checkbox id="field-terms" />
          <FieldContent>
            <FieldDescription>
              I agree to the terms and conditions
            </FieldDescription>
          </FieldContent>
        </Field>
      </FieldLabel>
    </FieldGroup>
  )
}
