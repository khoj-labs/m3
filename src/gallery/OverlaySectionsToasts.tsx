import { Loader2Icon } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import Snippet from "@/boilerplate/gallery/Snippet"
import { Backdrop } from "@/components/ui/backdrop"
import { Button } from "@/components/ui/button"
import { Section, Row } from "./Section"

export function OverlaySectionsToasts() {
  const [backdrop, setBackdrop] = useState<false | "scrim" | "blur">(false)
  return (
    <>
      <Section name="sonner" title="Sonner">
        <Row label="Toast types">
          <Button
            variant="outline"
            onClick={() => toast("Event created", { description: "Sunday, December 03, 2023" })}
          >
            Default
          </Button>
          <Button variant="outline" onClick={() => toast.success("Saved")}>Success</Button>
          <Button variant="outline" onClick={() => toast.error("Something failed")}>Error</Button>
          <Button variant="outline" onClick={() => toast.info("FYI")}>Info</Button>
          <Button variant="outline" onClick={() => toast.warning("Careful")}>Warning</Button>
          <Button
            variant="outline"
            onClick={() =>
              toast("With action", { action: { label: "Undo", onClick: () => toast("Undone") } })
            }
          >
            Action
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.promise(new Promise((r) => setTimeout(r, 1500)), {
                loading: "Working…",
                success: "Done",
                error: "Failed",
              })
            }
          >
            <Loader2Icon className="hidden" />
            Promise
          </Button>
        </Row>
      </Section>

      <Section name="backdrop" title="Backdrop">
        <Row label="Click to show (click the backdrop to dismiss)">
          <Button variant="outline" onClick={() => setBackdrop("scrim")}>Scrim</Button>
          <Button variant="outline" onClick={() => setBackdrop("blur")}>Blur + spinner</Button>
        </Row>
        <Backdrop
          open={backdrop !== false}
          tone={backdrop === "blur" ? "blur" : "scrim"}
          onClick={() => setBackdrop(false)}
        >
          {backdrop === "blur" && <Loader2Icon className="size-10 animate-spin text-white" />}
        </Backdrop>
        <Snippet code={`import { Loader2Icon } from "lucide-react"
import { Backdrop } from "@/components/ui/backdrop"

// Always mounted; open fades it in. tone: scrim | dark | blur. invisible blocks clicks without dimming.
<Backdrop open={saving} tone="blur" onClick={() => setSaving(false)}>
  <Loader2Icon className="size-10 animate-spin text-md-primary" />
</Backdrop>`} />
      </Section>
    </>
  )
}
