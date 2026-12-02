import { StarIcon, UserIcon } from "lucide-react"
import Snippet from "@/boilerplate/gallery/Snippet"
import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Paper } from "@/components/ui/paper"
import { Separator } from "@/components/ui/separator"
import { Typography } from "@/components/ui/typography"
import { Section, Row } from "./Section"

export function TypographySection() {
  return (
    <Section name="typography" title="Typography">
      <Row label="Variants" className="flex-col items-start gap-2">
        {(["display", "headline", "title", "subtitle", "body-lg", "body", "label", "caption", "code"] as const).map(
          (v) => (
            <Typography key={v} variant={v}>{v} — The quick brown fox</Typography>
          ),
        )}
      </Row>
      <Row label="Tones / alignment / noWrap">
        <Typography tone="muted">muted</Typography>
        <Typography tone="primary">primary</Typography>
        <Typography tone="destructive">destructive</Typography>
        <Typography align="center" className="w-40 border border-dashed">center</Typography>
        <Typography noWrap className="w-32">This long text is truncated with an ellipsis</Typography>
      </Row>
      <Snippet code={`import { Typography } from "@/components/ui/typography"

// variant: display | headline | title | subtitle | body | body-lg | label | caption | code
<Typography variant="headline">Settings</Typography> // renders an <h2>
<Typography tone="muted">Changes save automatically.</Typography>
<Typography variant="label" render={<label htmlFor="email" />}>Email</Typography>`} />
    </Section>
  )
}

export function PaperSection() {
  return (
    <Section name="paper" title="Paper">
      <Row label="Elevation 0–3 / outlined / filled / shapes">
        {([0, 1, 2, 3] as const).map((e) => (
          <Paper key={e} elevation={e} className="grid size-24 place-items-center text-sm">elev {e}</Paper>
        ))}
        <Paper variant="outlined" className="grid size-24 place-items-center text-sm">outlined</Paper>
        <Paper variant="filled" className="grid size-24 place-items-center text-sm">filled</Paper>
        <Paper shape="square" className="grid size-24 place-items-center text-sm">square</Paper>
        <Paper shape="large" className="grid size-24 place-items-center text-sm">large</Paper>
      </Row>
      <Snippet code={`import { Paper } from "@/components/ui/paper"

// elevation: 0 | 1 | 2 | 3; variant: elevated | outlined | filled; shape: square | rounded | large
<Paper elevation={2} className="p-4">Raised surface</Paper>
<Paper variant="outlined" shape="large" render={<section />} className="p-4">Outlined section</Paper>`} />
    </Section>
  )
}

export function AvatarSection() {
  return (
    <Section name="avatar" title="Avatar">
      <Row label="Sizes / fallback / image / badge / group">
        <Avatar size="sm"><AvatarFallback>SM</AvatarFallback></Avatar>
        <Avatar><AvatarFallback>MD</AvatarFallback></Avatar>
        <Avatar size="lg"><AvatarFallback>LG</AvatarFallback></Avatar>
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar><AvatarFallback><UserIcon className="size-4" /></AvatarFallback><AvatarBadge /></Avatar>
        <AvatarGroup>
          <Avatar><AvatarFallback>A</AvatarFallback></Avatar>
          <Avatar><AvatarFallback>B</AvatarFallback></Avatar>
          <Avatar><AvatarFallback>C</AvatarFallback></Avatar>
          <AvatarGroupCount>+3</AvatarGroupCount>
        </AvatarGroup>
      </Row>
    </Section>
  )
}

export function BadgeSection() {
  return (
    <Section name="badge" title="Badge">
      <Row label="Variants">
        {(["default", "secondary", "destructive", "outline", "ghost", "link"] as const).map((v) => (
          <Badge key={v} variant={v}>{v}</Badge>
        ))}
        <Badge><StarIcon data-icon="inline-start" />With icon</Badge>
      </Row>
    </Section>
  )
}

export function SeparatorSection() {
  return (
    <Section name="separator" title="Separator">
      <Row label="Horizontal / vertical">
        <div className="w-48"><Separator /></div>
        <div className="flex h-6 items-center gap-3 text-sm">
          One<Separator orientation="vertical" />Two<Separator orientation="vertical" />Three
        </div>
      </Row>
    </Section>
  )
}
