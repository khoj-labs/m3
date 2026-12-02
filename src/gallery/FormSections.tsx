import { ButtonSection } from "./ButtonFormSections"
import { ComboboxSection } from "./ComboboxFormSections"
import { FabSection, SpeedDialSection } from "./FabSpeedDialFormSections"
import { InputGroupSection, InputSection, TextareaSection } from "./InputFormSections"
import { CheckboxSection, LabelSection } from "./LabelCheckboxFormSections"
import { RadioGroupSection } from "./RadioGroupFormSections"
import { RatingSection } from "./RatingFormSections"
import { SelectSection } from "./SelectFormSections"
import { SliderSection, SwitchSection } from "./SliderSwitchFormSections"
import { ToggleGroupSection, ToggleSection } from "./ToggleFormSections"
import { TransferListSection } from "./TransferListFormSections"

/** Input sections in alphabetical order by title (the left index follows the page order). */
export function FormSections() {
  return (
    <>
      <ButtonSection />
      <CheckboxSection />
      <ComboboxSection />
      <FabSection />
      <InputSection />
      <InputGroupSection />
      <LabelSection />
      <RadioGroupSection />
      <RatingSection />
      <SelectSection />
      <SliderSection />
      <SpeedDialSection />
      <SwitchSection />
      <TextareaSection />
      <ToggleSection />
      <ToggleGroupSection />
      <TransferListSection />
    </>
  )
}
