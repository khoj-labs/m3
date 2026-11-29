import type * as React from "react"

type StepDef = {
  label: string
  completed?: boolean
  /** Rendered under the active step in vertical orientation. */
  content?: React.ReactNode
  description?: string
  error?: boolean
  optional?: boolean
}

type StepStatus = "complete" | "active" | "error" | "upcoming"

export type { StepDef, StepStatus }
