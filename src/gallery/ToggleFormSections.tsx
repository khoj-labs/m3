import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Section, Row } from "./Section"

export function ToggleFormSections() {
  return (
    <>
      <Section name="toggle" title="Toggle">
        <Row label="Variants / sizes / states">
          <Toggle aria-label="bold"><BoldIcon /></Toggle>
          <Toggle variant="outline" aria-label="italic"><ItalicIcon /></Toggle>
          <Toggle variant="outline" defaultPressed aria-label="pressed"><UnderlineIcon /></Toggle>
          <Toggle size="sm" variant="outline"><BoldIcon />Small</Toggle>
          <Toggle size="lg" variant="outline"><BoldIcon />Large</Toggle>
          <Toggle disabled variant="outline"><BoldIcon />Disabled</Toggle>
        </Row>
      </Section>

      <Section name="toggle-group" title="Toggle Group">
        <Row label="Single / multiple / outline / disabled">
          <ToggleGroup defaultValue={["left"]}>
            <ToggleGroupItem value="left">Left</ToggleGroupItem>
            <ToggleGroupItem value="center">Center</ToggleGroupItem>
            <ToggleGroupItem value="right">Right</ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup multiple variant="outline" defaultValue={["b"]}>
            <ToggleGroupItem value="b" aria-label="bold"><BoldIcon /></ToggleGroupItem>
            <ToggleGroupItem value="i" aria-label="italic"><ItalicIcon /></ToggleGroupItem>
            <ToggleGroupItem value="u" aria-label="underline"><UnderlineIcon /></ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup variant="outline" disabled>
            <ToggleGroupItem value="a">A</ToggleGroupItem>
            <ToggleGroupItem value="b">B</ToggleGroupItem>
          </ToggleGroup>
        </Row>
      </Section>
    </>
  )
}
