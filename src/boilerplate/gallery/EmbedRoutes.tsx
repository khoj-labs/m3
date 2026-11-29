import { AnchorIcon, CableIcon, HouseIcon, InboxIcon, LogOutIcon, SearchIcon, SettingsIcon } from "lucide-react"
import { useState } from "react"
import { Route, Routes } from "react-router-dom"
import PageHeader from "@/boilerplate/common/PageHeader"
import AppShell from "@/boilerplate/layouts/AppShell"
import SideNav, { SideNavCtx } from "@/boilerplate/layouts/SideNav"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Typography } from "@/components/ui/typography"
import PrivateRouteEmbed, { base } from "./PrivateRouteEmbed"

/**
 * Pages rendered inside the gallery's <iframe>s. They need their own router (react-router
 * forbids nesting) and, for fixed-position components, a real viewport.
 * URLs: /boilerplate/embed/{appshell,sidenav,privateroute}
 */

const logo = <span className="font-heading text-lg font-medium">m3</span>
const logoCollapsed = <span className="font-heading text-lg font-medium">m</span>

function AppShellEmbed() {
  return (
    <Routes>
      <Route
        element={
          <AppShell
            nav={[
              { Icon: AnchorIcon, name: "Getting started", to: `${base}/appshell` },
              { Icon: CableIcon, name: "Connections", to: `${base}/appshell/connections` },
            ]}
            userMenu={[
              { Icon: SettingsIcon, name: "Settings", to: `${base}/appshell/settings` },
              { Icon: LogOutIcon, name: "Logout", to: `${base}/appshell/logout` },
            ]}
            user={{ name: "Ada Lovelace" }}
            headerTitle="AppShell"
            logo={logo}
            logoCollapsed={logoCollapsed}
          />
        }
      >
        <Route
          index
          element={
            <PageHeader
              title="Getting started"
              Icon={AnchorIcon}
              subtitle="Rendered in the main area. Try the nav and the chevron."
            />
          }
        />
        <Route path="connections" element={<PageHeader title="Connections" Icon={CableIcon} />} />
        <Route path="*" element={<PageHeader title="Another page" subtitle="From the avatar menu" />} />
      </Route>
    </Routes>
  )
}

function SideNavEmbed() {
  const [isFullNav, setIsFullNav] = useState(true)
  return (
    <TooltipProvider>
      <SideNavCtx.Provider value={{ isFullNav, setIsFullNav }}>
        <SideNav
          items={[
            { Icon: HouseIcon, name: "Home", to: `${base}/sidenav/a` },
            { Icon: SearchIcon, name: "Search", to: `${base}/sidenav/b` },
            { Icon: InboxIcon, name: "Inbox", to: `${base}/sidenav/c` },
          ]}
          logo={logo}
          logoCollapsed={logoCollapsed}
        />
      </SideNavCtx.Provider>
      <Typography
        tone="muted"
        className="p-6 pl-[calc(var(--layout-sidebar-width)+1.5rem)]"
      >
        Content area. The active item follows the route.
      </Typography>
    </TooltipProvider>
  )
}

export default function EmbedRoutes() {
  return (
    <Routes>
      <Route path="appshell/*" element={<AppShellEmbed />} />
      <Route path="sidenav/*" element={<SideNavEmbed />} />
      <Route path="privateroute/*" element={<PrivateRouteEmbed />} />
    </Routes>
  )
}
