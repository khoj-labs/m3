import { OverlaySectionsDialogs } from "./OverlaySectionsDialogs"
import { OverlaySectionsMenus } from "./OverlaySectionsMenus"
import { OverlaySectionsToasts } from "./OverlaySectionsToasts"

export function OverlaySections() {
  return (
    <>
      <OverlaySectionsDialogs />
      <OverlaySectionsMenus />
      <OverlaySectionsToasts />
    </>
  )
}
