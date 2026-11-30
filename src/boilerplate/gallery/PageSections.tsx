import { AppAlertsSection } from "./AppAlertsSection"
import { HeaderSection, NavSection, SideNavSection, UserSettingsSection } from "./ChromeSections"
import { AppShellSection, BrandedLayoutSection } from "./LayoutSections"
import { EmptyStateSection, ListPageSection } from "./ListPageSections"
import { PageHeaderSection } from "./PageHeaderSection"
import { PageNotFoundSection, PrivateRouteSection } from "./RoutingSections"

export function PageComponentsGroup() {
  return (
    <>
      <HeaderSection />
      <PageHeaderSection />
      <ListPageSection />
      <EmptyStateSection />
      <PrivateRouteSection />
      <AppAlertsSection />
      <NavSection />
      <SideNavSection />
      <UserSettingsSection />
      <PageNotFoundSection />
      <BrandedLayoutSection />
      <AppShellSection />
    </>
  )
}
