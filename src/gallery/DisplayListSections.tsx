import { BellIcon, ChevronsUpDownIcon, FolderIcon, HeartIcon, InboxIcon, SettingsIcon } from "lucide-react"
import { useState } from "react"
import Snippet from "@/boilerplate/gallery/Snippet"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  List,
  ListDivider,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemTrailing,
  ListSubheader,
} from "@/components/ui/list"
import { Paper } from "@/components/ui/paper"
import { Section } from "./Section"

export function DisplayListSections() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Section name="collapsible" title="Collapsible">
        <Collapsible open={open} onOpenChange={setOpen} className="w-72 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">3 starred repos</span>
            <CollapsibleTrigger render={<Button variant="ghost" size="icon-sm" aria-label="toggle" />}>
              <ChevronsUpDownIcon />
            </CollapsibleTrigger>
          </div>
          <div className="rounded-lg border px-3 py-2 text-sm">repo/one</div>
          <CollapsibleContent className="space-y-2">
            <div className="rounded-lg border px-3 py-2 text-sm">repo/two</div>
            <div className="rounded-lg border px-3 py-2 text-sm">repo/three</div>
          </CollapsibleContent>
        </Collapsible>
      </Section>

      <Section name="list" title="List">
        <Paper variant="outlined" className="w-80">
          <List>
            <ListSubheader>Mail</ListSubheader>
            <ListItem render={<button />} selected>
              <ListItemIcon><InboxIcon /></ListItemIcon>
              <ListItemText primary="Inbox" secondary="Selected" />
              <ListItemTrailing>24</ListItemTrailing>
            </ListItem>
            <ListItem render={<button />}>
              <ListItemIcon><FolderIcon /></ListItemIcon>
              <ListItemText primary="Archive" secondary="Interactive" />
            </ListItem>
            <ListItem>
              <ListItemIcon><HeartIcon /></ListItemIcon>
              <ListItemText primary="Static item" secondary="Not interactive" />
            </ListItem>
            <ListItem render={<button />} disabled>
              <ListItemIcon><BellIcon /></ListItemIcon>
              <ListItemText primary="Disabled" />
            </ListItem>
            <ListDivider />
            <ListItem render={<button />}>
              <ListItemIcon><SettingsIcon /></ListItemIcon>
              <ListItemText primary="Settings" />
            </ListItem>
          </List>
        </Paper>
        <Snippet code={`import { InboxIcon } from "lucide-react"
import { Link } from "react-router-dom"
import { List, ListDivider, ListItem, ListItemIcon, ListItemText, ListItemTrailing, ListSubheader } from "@/components/ui/list"

<List>
  <ListSubheader>Mail</ListSubheader>
  {/* render turns the row into a link or button (Base UI render prop, not asChild) */}
  <ListItem render={<Link to="/inbox" />} selected>
    <ListItemIcon><InboxIcon /></ListItemIcon>
    <ListItemText primary="Inbox" secondary="24 unread" />
    <ListItemTrailing>24</ListItemTrailing>
  </ListItem>
  <ListDivider />
  <ListItem render={<button onClick={openSettings} />}>
    <ListItemText primary="Settings" />
  </ListItem>
</List>`} />
      </Section>
    </>
  )
}
