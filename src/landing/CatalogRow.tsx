import CopyButton from "@/boilerplate/gallery/CopyButton"
import { Button } from "@/components/ui/button"
import { Paper } from "@/components/ui/paper"
import { Typography } from "@/components/ui/typography"
import { type CatalogItem } from "./catalog"

/** One catalog entry: name, use-when, install command with copy, what it pulls in, and its gallery section. */
export function CatalogRow({ item }: { item: CatalogItem }) {
  return (
    <Paper variant="outlined" elevation={0} className="flex flex-col gap-2 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Typography variant="subtitle">{item.name}</Typography>
        {item.gallery && (
          <Button variant="ghost" size="sm" nativeButton={false} render={<a href={item.gallery.href} />}>View in gallery</Button>
        )}
      </div>
      <Typography tone="muted">{item.useWhen}</Typography>
      <div className="flex flex-wrap items-center gap-2">
        <Typography variant="code">{item.install}</Typography>
        <CopyButton text={item.install} idleLabel="Copy install command" />
      </div>
      <Typography variant="caption" tone="muted">Pulls in: {item.pulls}.</Typography>
    </Paper>
  )
}
