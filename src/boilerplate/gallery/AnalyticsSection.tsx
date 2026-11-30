import { useEffect, useState } from "react"
import { configureAnalytics, identifyUser, init, reset, trackEvents, trackPageView } from "@/boilerplate/utils/analytics"
import { Events, type AnalyticsAdapter, type EventName } from "@/boilerplate/utils/analytics.types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Section, Row } from "@/gallery/Section"
import { Field } from "./GalleryField"
import Snippet from "./Snippet"
import { Pre, prettyJson } from "./UtilSectionParts"

type AnalyticsCall = { name: string; payload?: unknown }

export function AnalyticsSection() {
  const [calls, setCalls] = useState<AnalyticsCall[]>([])
  const [failing, setFailing] = useState(false)
  const [eventName, setEventName] = useState<EventName>(Events.SIGNUP)
  const [props, setProps] = useState('{"plan":"pro"}')
  const [analyticsUser, setAnalyticsUser] = useState("ada")

  useEffect(() => {
    const record = (name: string, payload?: unknown) => setCalls((prev) => [{ name, payload }, ...prev].slice(0, 6))
    const recorder: AnalyticsAdapter = {
      identify: (args) => record("identify", args),
      init: () => record("init"),
      pageView: () => record("pageView"),
      reset: () => record("reset"),
      track: (name, properties) => record(`track ${name}`, properties),
    }
    const down = () => { throw new Error("provider down") }
    const broken: AnalyticsAdapter = { identify: down, init: down, pageView: down, reset: down, track: down }
    configureAnalytics({ adapters: failing ? [broken, recorder] : [recorder], enabled: true })
    return () => configureAnalytics({ adapters: [] })
  }, [failing])

  let parsedProps: Record<string, unknown> | undefined
  let propsError = false
  try { parsedProps = props.trim() ? JSON.parse(props) : undefined }
  catch { propsError = true }

  return (
    <Section name="analytics" title="analytics">
      <Row label="The facade below talks to a recording adapter registered with configureAnalytics">
        <Label>
          <Switch checked={failing} onCheckedChange={setFailing} />
          Also register a broken provider (isolated; see logger)
        </Label>
      </Row>
      <div className="grid items-end gap-4 sm:grid-cols-[10rem_1fr_auto]">
        <Field id="an-event" label="Event">
          <Select value={eventName} onValueChange={(v) => setEventName(v as EventName)}>
            <SelectTrigger id="an-event"><SelectValue /></SelectTrigger>
            <SelectContent>
              {Object.values(Events).map((e) => <SelectItem key={e} value={e}>{e}</SelectItem>)}
            </SelectContent>
          </Select>
        </Field>
        <Field id="an-props" label="Properties (JSON)">
          <Input id="an-props" aria-invalid={propsError} value={props} onChange={(e) => setProps(e.target.value)} />
        </Field>
        <Button disabled={propsError} onClick={() => trackEvents(eventName, parsedProps)}>trackEvents</Button>
      </div>
      <Row label="Other calls">
        <Button variant="outline" onClick={init}>init</Button>
        <Button variant="outline" onClick={trackPageView}>trackPageView</Button>
        <Input
          aria-label="User id"
          className="w-32"
          value={analyticsUser}
          onChange={(e) => setAnalyticsUser(e.target.value)}
        />
        <Button variant="outline" onClick={() => identifyUser({ set: { plan: "pro" }, userId: analyticsUser })}>
          identifyUser
        </Button>
        <Button variant="outline" onClick={reset}>reset</Button>
      </Row>
      <Pre>{calls.length ? prettyJson(calls) : "No calls recorded yet."}</Pre>
      <Snippet code={`configureAnalytics({ adapters: [posthogAdapter] })  // enabled outside dev by default
init()
identifyUser({ userId: user.id, set: { plan: "pro" } })
trackEvents(Events.SIGNUP, { plan: "pro" })
trackPageView()`} />
    </Section>
  )
}
