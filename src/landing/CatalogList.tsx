import { Button } from "@/components/ui/button"
import { Typography } from "@/components/ui/typography"
import { type Catalog, type CatalogItem } from "./catalog"
import { CatalogRow } from "./CatalogRow"

function Group({ items, title }: { items: CatalogItem[]; title: string }) {
  return (
    <div className="flex flex-col gap-3">
      <Typography variant="label" tone="muted">{title} ({items.length})</Typography>
      {items.map((item) => <CatalogRow key={item.name} item={item} />)}
    </div>
  )
}

/** The catalog: every m3 item with its use-when line, install command and pulls, then the shadcn components. */
export function CatalogList({ catalog }: { catalog: Catalog }) {
  const components = catalog.items.filter((i) => i.kind === "component")
  const boilerplate = catalog.items.filter((i) => i.kind === "boilerplate")
  return (
    <section className="flex flex-col gap-6">
      <Typography variant="title">Catalog</Typography>
      <Group title="Components" items={components} />
      <Group title="Boilerplate" items={boilerplate} />
      <div className="flex flex-col gap-3">
        <Typography variant="label" tone="muted">shadcn components ({catalog.shadcn.length})</Typography>
        <Typography variant="caption" tone="muted">Installed from shadcn with the standard API, restyled by @m3/theme. Each name opens its gallery section.</Typography>
        <div className="flex flex-wrap gap-2">
          {catalog.shadcn.map(({ gallery, install, name }) => (
            gallery
              ? <Button key={name} variant="outline" size="sm" title={install} nativeButton={false} render={<a href={gallery.href} />}>{name}</Button>
              : <Typography key={name} variant="code">{name}</Typography>
          ))}
        </div>
      </div>
    </section>
  )
}
