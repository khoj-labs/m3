import { useState } from "react"
import { useAppAlerts, type AppAlert } from "@/boilerplate/common/AppAlerts"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Typography } from "@/components/ui/typography"
import { Section } from "@/gallery/Section"
import { Field } from "./GalleryField"
import Snippet from "./Snippet"

export function AppAlertsSection() {
  const { addAlert } = useAppAlerts()
  const [alertMessage, setAlertMessage] = useState("Saved successfully")
  const [alertType, setAlertType] = useState<AppAlert["type"]>("success")
  const [alertDuration, setAlertDuration] = useState("")

  return (
    <Section name="AppAlerts" title="App Alerts">
      <div className="grid items-end gap-4 sm:grid-cols-[1fr_10rem_10rem_auto]">
        <Field id="al-msg" label="Message">
          <Input id="al-msg" value={alertMessage} onChange={(e) => setAlertMessage(e.target.value)} />
        </Field>
        <Field id="al-type" label="Type">
          <Select value={alertType} onValueChange={(v) => setAlertType(v as AppAlert["type"])}>
            <SelectTrigger id="al-type"><SelectValue /></SelectTrigger>
            <SelectContent>{(["success", "info", "warning", "error"] as const).map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
          </Select>
        </Field>
        <Field id="al-dur" label="Duration ms (blank = default)">
          <Input id="al-dur" inputMode="numeric" value={alertDuration} onChange={(e) => setAlertDuration(e.target.value)} />
        </Field>
        <Button
          onClick={() => addAlert({
            duration: alertDuration ? Number(alertDuration) : undefined,
            message: alertMessage,
            type: alertType,
          })}
        >
          Show alert
        </Button>
      </div>
      <Typography variant="caption" tone="muted">Success and info appear bottom-left for 5s; warnings and errors stay top-right until dismissed.</Typography>
      <Snippet code={`<AppAlerts>
  <App />
</AppAlerts>

const { addAlert } = useAppAlerts()
addAlert({ type: "success", message: "Saved" })                 // bottom-left, 5s
addAlert({ type: "error", message: "Failed", duration: 8000 }) // top-right, sticky unless duration set`} />
    </Section>
  )
}
