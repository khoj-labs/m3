import { useState } from "react"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from "@/components/ui/combobox"
import { Section, Row } from "./Section"

const frameworks = ["React", "Vue", "Svelte", "Solid", "Angular", "Qwik"]

export function ComboboxFormSections() {
  const [multi, setMulti] = useState<string[]>(["React"])
  return (
    <Section name="combobox" title="Combobox">
      <Row label="Single / multiple chips / disabled">
        <Combobox items={frameworks} defaultValue="React">
          <ComboboxInput placeholder="Framework" className="w-48" />
          <ComboboxContent>
            <ComboboxEmpty>No results.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <Combobox items={frameworks} multiple value={multi} onValueChange={setMulti}>
          <ComboboxChips className="w-64">
            <ComboboxValue>
              {(values: string[]) => (
                <>
                  {values.map((v) => <ComboboxChip key={v}>{v}</ComboboxChip>)}
                  <ComboboxChipsInput placeholder="Add…" />
                </>
              )}
            </ComboboxValue>
          </ComboboxChips>
          <ComboboxContent>
            <ComboboxEmpty>No results.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <Combobox items={frameworks} disabled>
          <ComboboxInput placeholder="Disabled" className="w-48" />
        </Combobox>
      </Row>
    </Section>
  )
}
