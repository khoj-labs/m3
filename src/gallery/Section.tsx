import type { ReactNode } from "react"
import { Typography } from "@/components/ui/typography"
import { InstallLine } from "@/landing/InstallLine"

/**
 * `name` must match the file name in components/ui (see scripts/check-gallery.mjs). InstallLine reads catalog.json.
 * `also` is a second file name this section covers (e.g. shadcn `card` and `m3-card`). It gets a hidden anchor so old
 * `#card` links land here. The anchor has no data-gallery, so GalleryNav does not list it as a separate entry.
 */
export function Section({ also, children, name, title }: {
  children: ReactNode
  name: string
  title: string
  also?: string
}) {
  return (
    <section id={name} data-gallery={name} className="scroll-mt-20 border-b border-border py-12">
      {also && <span id={also} aria-hidden className="block scroll-mt-20" />}
      <Typography variant="title" className="mb-6">{title}</Typography>
      <InstallLine name={name} />
      <div className="flex flex-col gap-8">{children}</div>
    </section>
  )
}

export function Row({ label, children, className = "" }: { children: ReactNode; label: string; className?: string }) {
  return (
    <div>
      <Typography variant="label" tone="muted" className="mb-3 block">{label}</Typography>
      <div className="rounded-xl border border-border p-6">
        <div className={`flex flex-wrap items-center gap-4 ${className}`}>{children}</div>
      </div>
    </div>
  )
}
