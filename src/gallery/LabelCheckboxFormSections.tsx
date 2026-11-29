import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Section, Row } from "./Section"

export function LabelCheckboxFormSections() {
  return (
    <>
      <Section name="label" title="Label">
        <Row label="Paired with controls (used throughout this page)">
          <div className="flex flex-col gap-2">
            <Label htmlFor="lbl-demo">Email</Label>
            <Input id="lbl-demo" placeholder="you@example.com" className="w-56" />
          </div>
          <Label><Checkbox /> Inline label</Label>
        </Row>
      </Section>

      <Section name="checkbox" title="Checkbox">
        <Row label="States">
          <Label><Checkbox /> Unchecked</Label>
          <Label><Checkbox defaultChecked /> Checked</Label>
          <Label><Checkbox indeterminate /> Indeterminate</Label>
          <Label><Checkbox disabled /> Disabled</Label>
          <Label><Checkbox disabled defaultChecked /> Disabled checked</Label>
          <Label><Checkbox aria-invalid defaultChecked={false} /> Invalid</Label>
        </Row>
      </Section>
    </>
  )
}
