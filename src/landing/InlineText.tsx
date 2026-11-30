import { Fragment } from "react"
import { Typography } from "@/components/ui/typography"

/** Renders catalog text: each `backticked` span becomes inline code. */
export function InlineText({ text }: { text: string }) {
  return text.split(/`([^`]+)`/).map((part, i) => (
    i % 2 ? <Typography key={i} variant="code">{part}</Typography> : <Fragment key={i}>{part}</Fragment>
  ))
}
