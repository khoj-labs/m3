/** The three M3 card types over Card: elevated, filled, outlined. Use when you need a card per the M3 spec. */
import { cva, type VariantProps } from "class-variance-authority"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

/** Values from the M3 card spec, existing color roles only. `ring-0` drops Card's own ring. */
const m3CardVariants = cva("ring-0", {
  variants: {
    variant: {
      elevated: "bg-md-surface-container-low shadow-elevation-1",
      filled: "bg-md-surface-container-highest shadow-none",
      outlined: "border border-md-outline-variant bg-md-surface shadow-none",
    },
  },
  defaultVariants: { variant: "elevated" },
})

function M3Card({
  className,
  variant,
  ...props
}: React.ComponentProps<typeof Card> & VariantProps<typeof m3CardVariants>) {
  return <Card data-slot="m3-card" className={cn(m3CardVariants({ variant }), className)} {...props} />
}

export { M3Card, m3CardVariants }
