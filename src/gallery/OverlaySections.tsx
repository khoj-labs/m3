import { DialogSection, PopoverSection, SheetSection, TooltipSection } from "./OverlaySectionsDialogs"
import { DropdownMenuSection } from "./OverlaySectionsMenus"
import { BackdropSection, SonnerSection } from "./OverlaySectionsToasts"

/** Overlay sections in alphabetical order by title (the left index follows the page order). */
export function OverlaySections() {
  return (
    <>
      <BackdropSection />
      <DialogSection />
      <DropdownMenuSection />
      <PopoverSection />
      <SheetSection />
      <SonnerSection />
      <TooltipSection />
    </>
  )
}
