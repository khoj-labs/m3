import { ButtonFormSections } from "./ButtonFormSections"
import { ComboboxFormSections } from "./ComboboxFormSections"
import { FabSpeedDialFormSections } from "./FabSpeedDialFormSections"
import { InputFormSections } from "./InputFormSections"
import { LabelCheckboxFormSections } from "./LabelCheckboxFormSections"
import { RadioGroupFormSections } from "./RadioGroupFormSections"
import { RatingFormSections } from "./RatingFormSections"
import { SelectFormSections } from "./SelectFormSections"
import { SliderSwitchFormSections } from "./SliderSwitchFormSections"
import { ToggleFormSections } from "./ToggleFormSections"
import { TransferListFormSections } from "./TransferListFormSections"

export function FormSections() {
  return (
    <>
      <ButtonFormSections />
      <LabelCheckboxFormSections />
      <RadioGroupFormSections />
      <SelectFormSections />
      <SliderSwitchFormSections />
      <InputFormSections />
      <ToggleFormSections />
      <ComboboxFormSections />
      <RatingFormSections />
      <TransferListFormSections />
      <FabSpeedDialFormSections />
    </>
  )
}
