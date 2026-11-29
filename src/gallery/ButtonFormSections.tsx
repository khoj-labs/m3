import { DownloadIcon, Loader2Icon, PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Section, Row } from "./Section"

export function ButtonFormSections() {
  return (
    <Section name="button" title="Button">
      <Row label="Variants">
        {(["default", "secondary", "outline", "ghost", "destructive", "link"] as const).map((v) => (
          <Button key={v} variant={v}>{v}</Button>
        ))}
      </Row>
      <Row label="Sizes">
        {(["xs", "sm", "default", "lg"] as const).map((s) => <Button key={s} size={s}>{s}</Button>)}
        {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map((s) => (
          <Button key={s} size={s} variant="outline" aria-label={s}><PlusIcon /></Button>
        ))}
      </Row>
      <Row label="With icon / loading / disabled">
        <Button><DownloadIcon data-icon="inline-start" />Download</Button>
        <Button variant="secondary">
          <Loader2Icon className="animate-spin" data-icon="inline-start" />Loading
        </Button>
        {(["default", "secondary", "outline", "ghost", "destructive", "link"] as const).map((v) => (
          <Button key={v} variant={v} disabled>{v} disabled</Button>
        ))}
      </Row>
    </Section>
  )
}
