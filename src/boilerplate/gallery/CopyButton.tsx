import { CheckIcon, CopyIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCopy } from "./useCopy"

/** Icon button that copies `text`; its label says Copied or Copy failed for a moment. */
export default function CopyButton({ text, className, idleLabel = "Copy" }: { text: string; className?: string; idleLabel?: string }) {
  const { copy, status } = useCopy(text)
  const label = { copied: "Copied", failed: "Copy failed", idle: idleLabel }[status]
  return (
    <Button variant="ghost" size="icon-sm" className={className} aria-label={label} title={label} onClick={copy}>
      {status === "copied" ? <CheckIcon /> : status === "failed" ? <XIcon /> : <CopyIcon />}
    </Button>
  )
}
