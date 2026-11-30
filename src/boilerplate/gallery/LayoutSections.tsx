import PageHeader from "@/boilerplate/common/PageHeader"
import BrandedLayout from "@/boilerplate/layouts/BrandedLayout"
import { Typography } from "@/components/ui/typography"
import { Section } from "@/gallery/Section"
import Frame from "./Frame"
import Snippet from "./Snippet"

export function BrandedLayoutSection() {
  return (
    <Section name="BrandedLayout" title="Marketing Layout">
      <Frame className="h-80">
        <BrandedLayout
          logo={<span className="font-heading text-lg font-medium">m3</span>}
          footer={<Typography variant="caption" tone="muted" className="block px-[5%] pb-4">Footer slot</Typography>}
        >
          <PageHeader title="Welcome" subtitle="For logged-out and marketing pages" />
        </BrandedLayout>
      </Frame>
      <Snippet code={`<BrandedLayout logo={<Logo />} footer={<Footer />}>
  <Landing />
</BrandedLayout>`} />
    </Section>
  )
}

export function AppShellSection() {
  return (
    <Section name="AppShell" title="Page Shell">
      <Typography tone="muted">The whole chrome: header, collapsible side nav and main area. Click the nav items, the chevron and the avatar. It runs in its own router, so it navigates without leaving this page.</Typography>
      <iframe title="AppShell demo" src="/boilerplate/embed/appshell" loading="lazy" className="h-[28rem] w-full rounded-xl border border-border" />
      <Snippet code={`<Route
  element={
    <AppShell
      nav={navItems}
      userMenu={menuItems}
      user={user}
      headerTitle="Dashboard"
      logo={<Logo />}
      logoCollapsed={<Mark />}
    />
  }
>
  <Route index element={<Home />} />   {/* rendered in <main> via <Outlet /> */}
</Route>`} />
    </Section>
  )
}
