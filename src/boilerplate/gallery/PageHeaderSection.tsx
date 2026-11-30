import { HouseIcon, icons, type LucideIcon } from "lucide-react"
import { useState } from "react"
import PageHeader from "@/boilerplate/common/PageHeader"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import { Typography } from "@/components/ui/typography"
import { Section } from "@/gallery/Section"
import { Field } from "./GalleryField"
import Snippet from "./Snippet"

/** "arrow-left" | "arrow_left" | "ArrowLeft" | "x" → "ArrowLeft" | "X" */
const toPascal = (name: string) =>
  name.trim().split(/[\s_-]+/).filter(Boolean).map((part) => part[0].toUpperCase() + part.slice(1)).join("")

function resolveIcon(name: string): { found: boolean; Icon: LucideIcon } {
  const Icon = icons[toPascal(name) as keyof typeof icons] as LucideIcon | undefined
  return Icon ? { Icon, found: true } : { Icon: icons.X, found: false }
}

export function PageHeaderSection() {
  // PageHeader playground
  const [title, setTitle] = useState("Page title")
  const [subtitle, setSubtitle] = useState("")
  const [iconName, setIconName] = useState("x")
  const [withCreate, setWithCreate] = useState(false)
  const [withCrumbs, setWithCrumbs] = useState(false)
  const { Icon, found } = resolveIcon(iconName)

  const snippet = [
    "<PageHeader",
    `  title=${title}`,
    `  Icon={${found ? toPascal(iconName) : "X"}}`,
    subtitle && `  subtitle="${subtitle}"`,
    withCreate && `  createLink="/add-new"`,
    withCrumbs && `  breadcrumbs={[{ icon: <House />, label: "Home", href: "/" }, { icon: <${found ? toPascal(iconName) : "X"} />, label: "${title}", href: "/list" }]}`,
    "/>",
  ].filter(Boolean).join("\n")

  return (
    <Section name="PageHeader" title="PageHeader">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="ph-title" label="Title">
          <Input id="ph-title" value={title} onChange={(e) => setTitle(e.target.value)} />
        </Field>
        <Field id="ph-subtitle" label="Subtitle (optional)">
          <Input id="ph-subtitle" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
        </Field>
        <Field id="ph-icon" label="Icon (any lucide name, e.g. x, anchor, arrow-left)">
          <Input id="ph-icon" aria-invalid={!found} value={iconName} onChange={(e) => setIconName(e.target.value)} />
          {!found && <Typography variant="caption" tone="destructive">No icon named “{iconName}”, showing X.</Typography>}
        </Field>
        <div className="flex items-end gap-6">
          <Label><Switch checked={withCreate} onCheckedChange={setWithCreate} /> Create button</Label>
          <Label><Switch checked={withCrumbs} onCheckedChange={setWithCrumbs} /> Breadcrumbs</Label>
        </div>
      </div>
      <div className="rounded-xl border border-border p-4">
        <PageHeader
          title={title}
          Icon={Icon}
          subtitle={subtitle || undefined}
          createLink={withCreate ? "#PageHeader" : undefined}
          breadcrumbs={withCrumbs
            ? [{ href: "#PageHeader", icon: <HouseIcon />, label: "Home" }, { href: "#details", icon: <Icon />, label: title }]
            : undefined}
        />
        <div className="mt-6 flex flex-col gap-2"><Skeleton className="h-4 w-2/3" /><Skeleton className="h-4 w-1/2" /><Skeleton className="h-4 w-3/5" /></div>
      </div>
      <Snippet code={snippet} />
      <Snippet code={`import { InboxIcon } from "lucide-react"
import PageHeader from "@/boilerplate/common/PageHeader"

<PageHeader
  title="Inbox"
  Icon={InboxIcon}
  subtitle="Messages from your team"
  createLink="/inbox/new" // shows a "Create New" button (rename it with createLabel)
  breadcrumbs={[{ label: "Home", href: "/" }, { label: "Inbox", href: "/inbox" }]}
/>`} />
    </Section>
  )
}
