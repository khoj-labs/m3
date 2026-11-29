import { useState } from "react"
import ErrorBoundary from "@/boilerplate/common/ErrorBoundary"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Typography } from "@/components/ui/typography"
import { Section, Row } from "@/gallery/Section"
import Snippet from "./Snippet"

function Bomb(): React.ReactNode {
  throw new Error("Demo render error")
}

export function ErrorBoundarySection() {
  const [crashDefault, setCrashDefault] = useState(false)
  const [crashCustom, setCrashCustom] = useState(false)
  const [resetKey, setResetKey] = useState(0)
  const [caught, setCaught] = useState("")

  return (
    <Section name="ErrorBoundary" title="ErrorBoundary">
      <Row label="Default fallback / custom fallback + onError">
        <Button variant="destructive" onClick={() => setCrashDefault(true)}>Crash (default)</Button>
        <Button variant="destructive" onClick={() => setCrashCustom(true)}>Crash (custom)</Button>
        <Button
          variant="outline"
          onClick={() => { setCrashDefault(false); setCrashCustom(false); setCaught(""); setResetKey((k) => k + 1) }}
        >
          Reset
        </Button>
      </Row>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border p-4">
          <ErrorBoundary key={`d${resetKey}`} homeHref="#ErrorBoundary" supportEmail="help@example.com">
            {crashDefault
              ? <Bomb />
              : <Typography tone="muted">Healthy child. Press “Crash (default)”.</Typography>}
          </ErrorBoundary>
        </div>
        <div className="rounded-xl border border-border p-4">
          <ErrorBoundary
            key={`c${resetKey}`}
            fallback={
              <Alert variant="destructive">
                <AlertTitle>Custom fallback</AlertTitle>
                <AlertDescription>This widget crashed; the rest of the page is fine.</AlertDescription>
              </Alert>
            }
            onError={(error) => setCaught(error.message)}
          >
            {crashCustom ? <Bomb /> : <Typography tone="muted">Healthy child. Press “Crash (custom)”.</Typography>}
          </ErrorBoundary>
          {caught && (
            <Typography variant="caption" tone="muted" className="mt-2 block">
              onError received: {caught}
            </Typography>
          )}
        </div>
      </div>
      <Snippet code={`<ErrorBoundary
  homeHref="/"
  supportEmail="help@example.com"
  fallback={<MyFallback />}                 // optional
  onError={(error, info) => report(error)}  // optional; defaults to Logger.error
>
  <App />
</ErrorBoundary>`} />
    </Section>
  )
}
