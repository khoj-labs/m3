import { CopyIcon, PlusIcon, PrinterIcon, SaveIcon } from "lucide-react"
import Snippet from "@/boilerplate/gallery/Snippet"
import { Fab } from "@/components/ui/fab"
import { SpeedDial } from "@/components/ui/speed-dial"
import { Section, Row } from "./Section"

export function FabSpeedDialFormSections() {
  return (
    <>
      <Section name="fab" title="FAB">
        <Row label="Variants">
          {(["primary", "secondary", "tertiary", "surface", "solid"] as const).map((v) => (
            <Fab key={v} variant={v} aria-label={v}><PlusIcon /></Fab>
          ))}
        </Row>
        <Row label="Sizes / extended / disabled">
          <Fab size="sm" aria-label="small"><PlusIcon /></Fab>
          <Fab aria-label="default"><PlusIcon /></Fab>
          <Fab size="lg" aria-label="large"><PlusIcon /></Fab>
          <Fab extended><PlusIcon />Compose</Fab>
          <Fab extended variant="tertiary" size="lg"><PlusIcon />Large extended</Fab>
          <Fab disabled aria-label="disabled"><PlusIcon /></Fab>
        </Row>
        <Snippet code={`import { PlusIcon } from "lucide-react"
import { Fab } from "@/components/ui/fab"

// variant: primary | secondary | tertiary | surface | solid; size: sm | default | lg
<Fab aria-label="Create" className="fixed right-4 bottom-4" onClick={create}><PlusIcon /></Fab>
<Fab extended variant="secondary" onClick={compose}><PlusIcon />Compose</Fab>`} />
      </Section>

      <Section name="speed-dial" title="Speed Dial">
        <Row label="Directions (click to open; Esc closes). The first is open by default.">
          {([
            ["up", "items-end justify-center"],
            ["down", "items-start justify-center"],
            ["left", "items-center justify-end"],
            ["right", "items-center justify-start"],
          ] as const).map(([d, place], i) => (
            <div key={d} className={`flex h-72 w-56 rounded-xl border border-dashed border-border p-4 ${place}`}>
              <SpeedDial
                direction={d}
                defaultOpen={i === 0}
                actions={[
                  { key: "copy", icon: <CopyIcon />, label: "Copy" },
                  { key: "save", icon: <SaveIcon />, label: "Save" },
                  { key: "print", icon: <PrinterIcon />, label: "Print" },
                ]}
              />
            </div>
          ))}
        </Row>
        <Snippet code={`import { CopyIcon, PrinterIcon, SaveIcon } from "lucide-react"
import { SpeedDial } from "@/components/ui/speed-dial"

// Click or focus opens it, Esc closes it. direction: up | down | left | right
<SpeedDial
  className="fixed right-4 bottom-4"
  direction="up"
  aria-label="Document actions"
  actions={[
    { key: "copy", icon: <CopyIcon />, label: "Copy", onSelect: copy },
    { key: "save", icon: <SaveIcon />, label: "Save", onSelect: save },
    { key: "print", icon: <PrinterIcon />, label: "Print", onSelect: print },
  ]}
/>`} />
      </Section>
    </>
  )
}
