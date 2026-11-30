import CopyButton from "@/boilerplate/gallery/CopyButton"
import { Typography } from "@/components/ui/typography"
import { type SectionInstall, useCatalog } from "./catalog"

/** Under a gallery section's title: its install command with a copy button, or nothing when it is not installable. */
export function InstallLine({ name }: { name: string }) {
  const entry: SectionInstall | undefined = useCatalog().catalog?.sections[name]
  if (!entry) return null
  return (
    <div className="-mt-2 mb-4 flex flex-wrap items-center gap-x-3 gap-y-1">
      <Typography variant="code">{entry.install}</Typography>
      <CopyButton text={entry.install} idleLabel="Copy install command" />
      {entry.m3Deps.length > 0 && <Typography variant="caption" tone="muted">pulls in: {entry.m3Deps.join(", ")}</Typography>}
    </div>
  )
}
