import { List, ListItem, ListItemText, ListSubheader } from "@/components/ui/list"
import { Paper } from "@/components/ui/paper"
import { Typography } from "@/components/ui/typography"
import { type Catalog } from "./catalog"
import { CatalogList } from "./CatalogList"
import { InlineText } from "./InlineText"

/** Everything the catalog says, in the order of llms.txt: summary, the MUI note, install, rules, then the catalog. */
export function LandingBody({ catalog }: { catalog: Catalog }) {
  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-4">
        <Typography variant="display">m3</Typography>
        <Typography variant="body-lg"><InlineText text={catalog.summary} /></Typography>
        <Paper variant="outlined" elevation={0} className="flex flex-col gap-1 p-4">
          <Typography variant="label" tone="primary">{catalog.notMui.title}</Typography>
          <Typography><InlineText text={catalog.notMui.body} /></Typography>
        </Paper>
      </section>

      <section className="flex flex-col gap-3">
        <Typography variant="title">Install</Typography>
        <List>
          {catalog.install.map((step, i) => (
            <ListItem key={step}>
              <ListItemText primary={<Typography><InlineText text={`${i + 1}. ${step}`} /></Typography>} />
            </ListItem>
          ))}
        </List>
        <Typography variant="caption" tone="muted"><InlineText text={catalog.installNote} /></Typography>
      </section>

      <section className="flex flex-col gap-3">
        <ListSubheader className="px-0">Rules for code that uses m3</ListSubheader>
        <List>
          {catalog.rules.map((rule) => (
            <ListItem key={rule}>
              <ListItemText primary={<Typography variant="body"><InlineText text={rule} /></Typography>} />
            </ListItem>
          ))}
        </List>
      </section>

      <CatalogList catalog={catalog} />
    </div>
  )
}
