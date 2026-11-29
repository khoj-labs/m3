import { TransferList } from "@/components/ui/transfer-list"
import { Section, Row } from "./Section"

export function TransferListFormSections() {
  return (
    <Section name="transfer-list" title="Transfer List">
      <Row label="Interactive (with a disabled item)">
        <TransferList
          items={[
            { id: "1", label: "Alpha" }, { id: "2", label: "Bravo" }, { id: "3", label: "Charlie" },
            { id: "4", label: "Delta", disabled: true }, { id: "5", label: "Echo" }, { id: "6", label: "Foxtrot" },
          ]}
          defaultValue={["5"]}
        />
      </Row>
    </Section>
  )
}
