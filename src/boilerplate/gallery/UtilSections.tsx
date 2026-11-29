import { AnalyticsSection } from "./AnalyticsSection"
import { CacheSection, ConstantsSection } from "./CacheSection"
import { ErrorBoundarySection } from "./ErrorBoundarySection"
import { ErrorCodesSection } from "./ErrorCodesSection"
import { HttpSection, ApiUrlsSection } from "./HttpSection"
import { LoggerSection } from "./LoggerSection"

export function UtilsGroup() {
  return (
    <>
      <LoggerSection />
      <AnalyticsSection />
      <ErrorCodesSection />
      <ErrorBoundarySection />
      <HttpSection />
      <ApiUrlsSection />
      <CacheSection />
      <ConstantsSection />
    </>
  )
}
