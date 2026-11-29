import { cva } from "class-variance-authority"

const stepperVariants = cva("flex", {
  variants: {
    orientation: {
      horizontal: "flex-row items-start",
      vertical: "flex-col",
    },
  },
  defaultVariants: { orientation: "horizontal" },
})

export { stepperVariants }
