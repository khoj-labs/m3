/** A Card lighter than the page in light and dark. Use when a dashboard of cards should read as separate tiles. */
import { cva, type VariantProps } from "class-variance-authority"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

/** Raised surface from the `--md-surface-raised` token; the shadow carries the lift in light mode. */
const raisedCardVariants = cva("bg-md-surface-raised", {
  variants: {
    elevation: {
      0: "shadow-none",
      1: "shadow-elevation-1",
      2: "shadow-elevation-2",
    },
  },
  defaultVariants: { elevation: 1 },
})

function RaisedCard({
  className,
  elevation,
  ...props
}: React.ComponentProps<typeof Card> & VariantProps<typeof raisedCardVariants>) {
  return (
    <Card
      data-slot="raised-card"
      className={cn(raisedCardVariants({ elevation }), className)}
      {...props}
    />
  )
}

export { RaisedCard, raisedCardVariants }
