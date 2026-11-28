import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Section, Row } from "./Section"

export function SliderSwitchFormSections() {
  const [range, setRange] = useState([20, 70])
  return (
    <>
      <Section name="slider" title="Slider">
        <Row label="Single / range / disabled / vertical" className="items-start">
          <Slider defaultValue={[40]} className="w-48" />
          <Slider value={range} onValueChange={(v) => setRange([...(v as number[])])} className="w-48" />
          <Slider defaultValue={[60]} disabled className="w-48" />
          <Slider defaultValue={[50]} orientation="vertical" className="h-24" />
        </Row>
      </Section>

      <Section name="switch" title="Switch">
        <Row label="Sizes and states">
          <Label><Switch /> Off</Label>
          <Label><Switch defaultChecked /> On</Label>
          <Label><Switch size="sm" defaultChecked /> Small</Label>
          <Label><Switch disabled /> Disabled</Label>
          <Label><Switch disabled defaultChecked /> Disabled on</Label>
        </Row>
      </Section>
    </>
  )
}
