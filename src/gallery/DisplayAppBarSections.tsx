import {
  ArrowLeftIcon,
  HouseIcon,
  InboxIcon,
  MenuIcon,
  MoreVerticalIcon,
  SearchIcon,
  SettingsIcon,
  UserIcon,
} from "lucide-react"
import { useState } from "react"
import Snippet from "@/boilerplate/gallery/Snippet"
import { AppBar, AppBarActions, AppBarLeading, AppBarTitle } from "@/components/ui/app-bar"
import { BottomNavigation, BottomNavigationItem } from "@/components/ui/bottom-navigation"
import { Button } from "@/components/ui/button"
import { Section } from "./Section"

export function DisplayAppBarSections() {
  const [nav, setNav] = useState("home")
  return (
    <>
      <Section name="app-bar" title="App Bar">
        {(["small", "center-aligned", "medium", "large"] as const).map((v) => (
          <div key={v} className="overflow-hidden rounded-xl border border-border">
            <AppBar variant={v} color={v === "large" ? "container" : "surface"}>
              <AppBarLeading>
                <Button variant="ghost" size="icon" aria-label="menu">
                  {v === "center-aligned" ? <MenuIcon /> : <ArrowLeftIcon />}
                </Button>
              </AppBarLeading>
              <AppBarTitle>{v}</AppBarTitle>
              <AppBarActions>
                <Button variant="ghost" size="icon" aria-label="search"><SearchIcon /></Button>
                <Button variant="ghost" size="icon" aria-label="more"><MoreVerticalIcon /></Button>
              </AppBarActions>
            </AppBar>
          </div>
        ))}
        <div className="overflow-hidden rounded-xl">
          <AppBar color="primary" elevated><AppBarTitle>Primary, elevated</AppBarTitle></AppBar>
        </div>
        <Snippet code={`import { ArrowLeftIcon, SearchIcon } from "lucide-react"
import { AppBar, AppBarActions, AppBarLeading, AppBarTitle } from "@/components/ui/app-bar"
import { Button } from "@/components/ui/button"

// variant: small | center-aligned | medium | large; color: surface | container | primary | transparent
<AppBar position="sticky" elevated={scrolled}>
  <AppBarLeading>
    <Button variant="ghost" size="icon" aria-label="Back"><ArrowLeftIcon /></Button>
  </AppBarLeading>
  <AppBarTitle>Inbox</AppBarTitle>
  <AppBarActions>
    <Button variant="ghost" size="icon" aria-label="Search"><SearchIcon /></Button>
  </AppBarActions>
</AppBar>`} />
      </Section>

      <Section name="bottom-navigation" title="Bottom Navigation">
        <div className="max-w-md overflow-hidden rounded-xl border border-border">
          <BottomNavigation value={nav} onValueChange={setNav}>
            <BottomNavigationItem value="home" icon={<HouseIcon />} label="Home" />
            <BottomNavigationItem value="search" icon={<SearchIcon />} label="Search" badge={3} />
            <BottomNavigationItem value="inbox" icon={<InboxIcon />} label="Inbox" />
            <BottomNavigationItem value="off" icon={<SettingsIcon />} label="Disabled" disabled />
          </BottomNavigation>
        </div>
        <div className="max-w-md overflow-hidden rounded-xl border border-border">
          <BottomNavigation defaultValue="a">
            <BottomNavigationItem value="a" icon={<HouseIcon />} label="Home" showLabel={false} />
            <BottomNavigationItem value="b" icon={<SearchIcon />} label="Search" showLabel={false} />
            <BottomNavigationItem value="c" icon={<UserIcon />} label="Profile" showLabel={false} />
          </BottomNavigation>
        </div>
        <Snippet code={`import { HouseIcon, InboxIcon, SearchIcon } from "lucide-react"
import { BottomNavigation, BottomNavigationItem } from "@/components/ui/bottom-navigation"

const [tab, setTab] = useState("home")

// onValueChange gets the item's value (a string), not an event
<BottomNavigation position="fixed" value={tab} onValueChange={setTab}>
  <BottomNavigationItem value="home" icon={<HouseIcon />} label="Home" />
  <BottomNavigationItem value="search" icon={<SearchIcon />} label="Search" />
  <BottomNavigationItem value="inbox" icon={<InboxIcon />} label="Inbox" badge={3} />
</BottomNavigation>`} />
      </Section>
    </>
  )
}
