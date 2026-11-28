import { DisplayAppBarSections } from "./DisplayAppBarSections"
import { DisplayContainerSections } from "./DisplayContainerSections"
import { DisplayDataSections } from "./DisplayDataSections"
import { DisplayListSections } from "./DisplayListSections"
import { DisplayNavigationSections } from "./DisplayNavigationSections"
import { DisplayPrimitiveSections } from "./DisplayPrimitiveSections"
import { DisplayStepperSections } from "./DisplayStepperSections"

export function DisplaySections() {
  return (
    <>
      <DisplayPrimitiveSections />
      <DisplayDataSections />
      <DisplayContainerSections />
      <DisplayNavigationSections />
      <DisplayListSections />
      <DisplayAppBarSections />
      <DisplayStepperSections />
    </>
  )
}
