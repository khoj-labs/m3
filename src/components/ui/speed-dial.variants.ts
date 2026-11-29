import { cva } from "class-variance-authority"

const actionsVariants = cva("absolute flex items-center gap-3", {
  variants: {
    direction: {
      up: "bottom-full mb-3 flex-col-reverse",
      down: "top-full mt-3 flex-col",
      left: "right-full mr-3 flex-row-reverse",
      right: "left-full ml-3 flex-row",
    },
  },
  defaultVariants: { direction: "up" },
})

export { actionsVariants }
