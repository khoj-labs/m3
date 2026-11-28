import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Section, Row } from "./Section"

export function RadioGroupFormSections() {
  return (
    <Section name="radio-group" title="Radio Group">
      <Row label="Vertical / horizontal / disabled item / invalid">
        <RadioGroup defaultValue="a">
          {["a", "b"].map((v) => <Label key={v}><RadioGroupItem value={v} /> Option {v.toUpperCase()}</Label>)}
          <Label><RadioGroupItem value="c" disabled /> Disabled</Label>
        </RadioGroup>
        <RadioGroup defaultValue="b" className="flex gap-4">
          {["a", "b", "c"].map((v) => <Label key={v}><RadioGroupItem value={v} /> {v.toUpperCase()}</Label>)}
        </RadioGroup>
        <RadioGroup disabled defaultValue="a">
          <Label><RadioGroupItem value="a" /> Group disabled</Label>
        </RadioGroup>
        <RadioGroup>
          <Label><RadioGroupItem value="a" aria-invalid /> Invalid</Label>
        </RadioGroup>
      </Row>
    </Section>
  )
}
