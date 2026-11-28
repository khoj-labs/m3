import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Section, Row } from "./Section"

export function SelectFormSections() {
  return (
    <Section name="select" title="Select">
      <Row label="Default / small / with groups / disabled / invalid">
        <Select defaultValue="apple">
          <SelectTrigger className="w-44"><SelectValue placeholder="Fruit" /></SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Fruits</SelectLabel>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="banana">Banana</SelectItem>
              <SelectItem value="cherry" disabled>Cherry (disabled)</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger size="sm" className="w-44"><SelectValue placeholder="Small" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="x">X</SelectItem>
            <SelectItem value="y">Y</SelectItem>
          </SelectContent>
        </Select>
        <Select disabled>
          <SelectTrigger className="w-44"><SelectValue placeholder="Disabled" /></SelectTrigger>
          <SelectContent><SelectItem value="x">X</SelectItem></SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-44" aria-invalid><SelectValue placeholder="Invalid" /></SelectTrigger>
          <SelectContent><SelectItem value="x">X</SelectItem></SelectContent>
        </Select>
      </Row>
    </Section>
  )
}
