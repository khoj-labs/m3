import { useState } from "react"

/** navigator.clipboard needs a secure, focused document; fall back to the legacy command. */
function legacyCopy(text: string) {
  const textarea = document.createElement("textarea")
  textarea.value = text
  textarea.style.position = "fixed"
  textarea.style.opacity = "0"
  document.body.appendChild(textarea)
  textarea.select()
  let ok = false
  try { ok = document.execCommand("copy") }
  catch { /* unsupported */ }
  textarea.remove()
  return ok
}

export type CopyStatus = "copied" | "failed" | "idle"

/** Copies `text` and reports "copied" or "failed" for 1.5 seconds. Shared by Snippet and the install lines. */
export function useCopy(text: string) {
  const [status, setStatus] = useState<CopyStatus>("idle")

  async function copy() {
    let ok = false
    try {
      await navigator.clipboard.writeText(text)
      ok = true
    }
    catch { ok = legacyCopy(text) }
    setStatus(ok ? "copied" : "failed")
    setTimeout(() => setStatus("idle"), 1500)
  }

  return { copy, status }
}
