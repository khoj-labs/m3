import { useState } from "react"
import Snippet from "@/boilerplate/gallery/Snippet"
import { Button } from "@/components/ui/button"
import { Stepper } from "@/components/ui/stepper"
import { Section, Row } from "./Section"

const steps = [
  { label: "Account", description: "Create credentials", content: "Pick a username and password." },
  { label: "Profile", optional: true, content: "Tell us about yourself." },
  { label: "Review", content: "Check everything and submit." },
]

export function DisplayStepperSections() {
  const [step, setStep] = useState(1)
  return (
    <Section name="stepper" title="Stepper">
      <Stepper steps={steps} activeStep={step} onStepClick={setStep} />
      <Row label="Vertical with content / error state / all complete" className="items-start gap-12">
        <Stepper steps={steps} activeStep={step} orientation="vertical" className="w-64" />
        <Stepper
          steps={[{ label: "Done" }, { label: "Failed", error: true }, { label: "Later" }]}
          activeStep={1}
          orientation="vertical"
        />
        <Stepper steps={[{ label: "A" }, { label: "B" }, { label: "C" }]} activeStep={3} />
      </Row>
      <Row label="Controls">
        <Button size="sm" variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))}>Back</Button>
        <Button size="sm" onClick={() => setStep((s) => Math.min(3, s + 1))}>Next</Button>
      </Row>
      <Snippet code={`import { Stepper, type StepDef } from "@/components/ui/stepper"

const steps: StepDef[] = [
  { label: "Account", description: "Create credentials" },
  { label: "Profile", optional: true },
  { label: "Review", content: <ReviewForm /> }, // content shows under the active step when vertical
]
const [active, setActive] = useState(0)

// Steps before activeStep render as complete. onStepClick makes the steps clickable.
<Stepper steps={steps} activeStep={active} onStepClick={setActive} />
<Stepper steps={steps} activeStep={active} orientation="vertical" />`} />
    </Section>
  )
}
