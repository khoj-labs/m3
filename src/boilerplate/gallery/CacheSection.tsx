import { useState } from "react"
import { remove, retrieve, retrieveJson, save, saveJson } from "@/boilerplate/utils/cache"
import { CacheKeys, type CacheKey } from "@/boilerplate/utils/constants"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Typography } from "@/components/ui/typography"
import { Section, Row } from "@/gallery/Section"
import { Field } from "./GalleryField"
import Snippet from "./Snippet"
import { Pre, prettyJson } from "./UtilSectionParts"

export function CacheSection() {
  const [cacheKey, setCacheKey] = useState<CacheKey>(CacheKeys.orgId)
  const [cacheValue, setCacheValue] = useState('{"a":1}')
  const [cacheResult, setCacheResult] = useState("")
  const [, setTick] = useState(0)

  const cacheAction = (run: () => unknown) => {
    const result = run()
    setCacheResult(result === undefined ? "ok" : prettyJson(result))
    setTick((t) => t + 1)
  }

  return (
    <Section name="cache" title="cache">
      <div className="grid items-end gap-4 sm:grid-cols-[12rem_1fr]">
        <Field id="ca-key" label="Key">
          <Select value={cacheKey} onValueChange={(v) => setCacheKey(v as CacheKey)}>
            <SelectTrigger id="ca-key"><SelectValue /></SelectTrigger>
            <SelectContent>
              {Object.values(CacheKeys).map((k) => <SelectItem key={k} value={k}>{k}</SelectItem>)}
            </SelectContent>
          </Select>
        </Field>
        <Field id="ca-val" label="Value">
          <Input id="ca-val" value={cacheValue} onChange={(e) => setCacheValue(e.target.value)} />
        </Field>
      </div>
      <Row label="Strings / JSON / remove">
        <Button onClick={() => cacheAction(() => save(cacheKey, cacheValue))}>save</Button>
        <Button variant="secondary" onClick={() => cacheAction(() => retrieve(cacheKey))}>retrieve</Button>
        <Button
          onClick={() => cacheAction(() => {
            try { saveJson(cacheKey, JSON.parse(cacheValue)) } catch { return "Value is not valid JSON" }
          })}
        >
          saveJson
        </Button>
        <Button variant="secondary" onClick={() => cacheAction(() => retrieveJson(cacheKey))}>retrieveJson</Button>
        <Button variant="destructive" onClick={() => cacheAction(() => remove(cacheKey))}>remove</Button>
      </Row>
      <Pre>{cacheResult || "Result appears here."}</Pre>
      <Table>
        <TableHeader><TableRow><TableHead>Key</TableHead><TableHead>Stored value</TableHead></TableRow></TableHeader>
        <TableBody>
          {Object.values(CacheKeys).map((k) => (
            <TableRow key={k}><TableCell>{k}</TableCell><TableCell>{retrieve(k) ?? "(empty)"}</TableCell></TableRow>
          ))}
        </TableBody>
      </Table>
      <Snippet code={`save(CacheKeys.token, "abc")
retrieve(CacheKeys.token)                    // "abc" | null
saveJson(CacheKeys.profileSrc, { a: 1 })
retrieveJson<Profile>(CacheKeys.profileSrc)  // parsed value | null (logs on bad JSON)
remove(CacheKeys.token)`} />
    </Section>
  )
}

export function ConstantsSection() {
  return (
    <Section name="constants" title="constants">
      <Typography tone="muted">CacheKeys: every localStorage key the boilerplate uses, defined once.</Typography>
      <Table>
        <TableHeader><TableRow><TableHead>CacheKeys.</TableHead><TableHead>Value</TableHead></TableRow></TableHeader>
        <TableBody>
          {Object.entries(CacheKeys).map(([k, v]) => (
            <TableRow key={k}><TableCell>{k}</TableCell><TableCell>{v}</TableCell></TableRow>
          ))}
        </TableBody>
      </Table>
      <Snippet code={`CacheKeys.userId   // "user-id": one place for every localStorage key`} />
    </Section>
  )
}
