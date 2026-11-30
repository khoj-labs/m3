import Snippet from "@/boilerplate/gallery/Snippet"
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
      <Snippet code={`import { TransferList, type TransferItem } from "@/components/ui/transfer-list"

const items: TransferItem[] = [
  { id: "read", label: "Read" },
  { id: "write", label: "Write" },
  { id: "admin", label: "Admin", disabled: true },
]
const [granted, setGranted] = useState<string[]>(["read"])

// value = ids in the right-hand list; onValueChange gets the new id array
<TransferList items={items} value={granted} onValueChange={setGranted} titles={["Available", "Granted"]} />`} />
    </Section>
  )
}
