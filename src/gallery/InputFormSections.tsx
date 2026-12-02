import { MailIcon, SearchIcon } from "lucide-react"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Textarea } from "@/components/ui/textarea"
import { Section, Row } from "./Section"

export function InputSection() {
  return (
    <Section name="input" title="Input">
      <Row label="Types and states">
        <Input placeholder="Default" className="w-44" />
        <Input defaultValue="With value" className="w-44" />
        <Input type="password" defaultValue="secret" className="w-44" />
        <Input type="file" className="w-56" />
        <Input disabled placeholder="Disabled" className="w-44" />
        <Input aria-invalid placeholder="Invalid" className="w-44" />
      </Row>
    </Section>
  )
}

export function InputGroupSection() {
  return (
    <Section name="input-group" title="Input Group">
      <Row label="Addons">
        <InputGroup className="w-56">
          <InputGroupAddon><SearchIcon /></InputGroupAddon>
          <InputGroupInput placeholder="Search…" />
        </InputGroup>
        <InputGroup className="w-56">
          <InputGroupInput placeholder="Email" />
          <InputGroupAddon align="inline-end"><MailIcon /></InputGroupAddon>
        </InputGroup>
      </Row>
    </Section>
  )
}

export function TextareaSection() {
  return (
    <Section name="textarea" title="Textarea">
      <Row label="Default / disabled / invalid">
        <Textarea placeholder="Default" className="w-56" />
        <Textarea disabled placeholder="Disabled" className="w-56" />
        <Textarea aria-invalid placeholder="Invalid" className="w-56" />
      </Row>
    </Section>
  )
}
