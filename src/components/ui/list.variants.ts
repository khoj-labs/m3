import { cva } from "class-variance-authority"

const listItemVariants = cva(
  "group/list-item relative flex w-full items-center gap-4 rounded-xl px-4 py-2 text-left text-sm outline-none transition-colors duration-(--motion-duration-short) ease-standard group-data-[dense]/list:py-1 data-[dense]:py-1",
  {
    variants: {
      interactive: {
        true: "cursor-pointer hover:bg-md-on-surface/8 focus-visible:bg-md-on-surface/12 focus-visible:ring-2 focus-visible:ring-ring/60 active:bg-md-on-surface/12",
        false: "",
      },
      selected: {
        true: "bg-md-secondary-container text-md-on-secondary-container hover:bg-md-secondary-container",
        false: "",
      },
      disabled: { true: "pointer-events-none opacity-40", false: "" },
    },
    defaultVariants: { interactive: false, selected: false, disabled: false },
  }
)

export { listItemVariants }
