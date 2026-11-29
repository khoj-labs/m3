import { LogOutIcon, SettingsIcon } from "lucide-react"
import { useState } from "react"
import type { NavItem } from "@/boilerplate/config/nav"
import Header from "@/boilerplate/layouts/Header"
import UserSettings from "@/boilerplate/layouts/UserSettings"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Typography } from "@/components/ui/typography"
import { Row, Section } from "@/gallery/Section"
import Frame from "./Frame"
import Snippet from "./Snippet"

const menu: NavItem[] = [
  { Icon: SettingsIcon, name: "Settings", to: "#UserSettings" },
  { Icon: LogOutIcon, name: "Logout", to: "#UserSettings" },
]

export function HeaderSection() {
  return (
    <Section name="Header" title="Header">
      <Frame className="h-24"><Header title="Header" user={{ name: "Ada Lovelace" }} userMenu={menu} /></Frame>
      <Snippet code={`// Reads the side-nav state, so render it inside <AppShell> (or a SideNavCtx.Provider)
<Header title="Dashboard" user={{ name: "Ada Lovelace" }} userMenu={menuItems} />`} />
    </Section>
  )
}

export function NavSection() {
  return (
    <Section name="nav" title="nav (NavItem)">
      <Typography tone="muted">The shape of every navigation entry: the side nav, the header menu and the user menu all take NavItem[].</Typography>
      <Snippet code={`import { InboxIcon, LogOutIcon, SettingsIcon } from "lucide-react"
import type { NavItem } from "@/boilerplate/config/nav"

export const navItems: NavItem[] = [
  { Icon: InboxIcon, name: "Inbox", to: "/inbox", createLink: "/inbox/new" }, // createLink: Create button in PageHeader
  { Icon: SettingsIcon, name: "Settings", to: "/settings" },
]
export const userMenu: NavItem[] = [{ Icon: LogOutIcon, name: "Logout", to: "/logout" }]

<AppShell nav={navItems} userMenu={userMenu} user={user} />`} />
    </Section>
  )
}

export function SideNavSection() {
  return (
    <Section name="SideNav" title="SideNav">
      <Typography tone="muted">Expand or collapse with the chevron; the active item follows the route.</Typography>
      <iframe title="SideNav demo" src="/boilerplate/embed/sidenav/b" loading="lazy" className="h-72 w-full max-w-md rounded-xl border border-border" />
      <Snippet code={`// Normally rendered by <AppShell>; standalone it needs the context
<SideNavCtx.Provider value={{ isFullNav, setIsFullNav }}>
  <SideNav items={navItems} logo={<Logo />} logoCollapsed={<Mark />} />
</SideNavCtx.Provider>`} />
    </Section>
  )
}

export function UserSettingsSection() {
  const [name, setName] = useState("Ada Lovelace")
  const [picture, setPicture] = useState("")

  return (
    <Section name="UserSettings" title="User Dropdown">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5"><Label htmlFor="us-name">Name (drives the initials)</Label><Input id="us-name" value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div className="flex flex-col gap-1.5"><Label htmlFor="us-pic">Picture URL (optional)</Label><Input id="us-pic" placeholder="https://…" value={picture} onChange={(e) => setPicture(e.target.value)} /></div>
      </div>
      <Row label="Click the avatar"><UserSettings user={{ name, picture: picture || undefined }} items={menu} /></Row>
      <Snippet code={`<UserSettings
  user={{ name: "Ada Lovelace", picture: avatarUrl }} // no picture: shows initials
  items={[{ Icon: Settings, name: "Settings", to: "/settings" }]}
/>`} />
    </Section>
  )
}
