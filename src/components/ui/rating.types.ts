import { cva, type VariantProps } from "class-variance-authority"
import type * as React from "react"

const ratingVariants = cva("inline-flex items-center gap-0.5 text-md-primary", {
  variants: {
    size: {
      sm: "[&_svg]:size-4",
      default: "[&_svg]:size-6",
      lg: "[&_svg]:size-8",
    },
  },
  defaultVariants: { size: "default" },
})

type RatingProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> &
  VariantProps<typeof ratingVariants> & {
    defaultValue?: number
    disabled?: boolean
    emptyIcon?: React.ReactNode
    icon?: React.ReactNode
    max?: number
    onValueChange?: (value: number) => void
    /** 1 = whole stars, 0.5 = half stars */
    precision?: 1 | 0.5
    readOnly?: boolean
    value?: number | null
  }

export { ratingVariants, type RatingProps }
