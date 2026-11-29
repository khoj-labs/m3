import { AppAlertsSection } from "./AppAlertsSection"
import { HeaderSection, SideNavSection, UserSettingsSection } from "./ChromeSections"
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
      <SideNavSection />
      <UserSettingsSection />
      <PageNotFoundSection />
      <BrandedLayoutSection />
      <AppShellSection />
    </>
  )
}
