/** shadcn Card plus a typed `raised` prop (1 or 2). Use when you want Card; import it from here, not from ./card. */
import { cva, type VariantProps } from "class-variance-authority"
import { Card as ShadcnCard, CardTitle as ShadcnCardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

/**
 * Raised levels. Light: a lighter surface and an elevation shadow. Dark: the shadow is invisible on the near-black
 * page, so `dark:` swaps it for a light top edge (plus a faint halo at 2). `true` is level 1.
 */
const cardVariants = cva("", {
  variants: {
    raised: {
      false: "",
      true: "bg-md-surface-raised shadow-elevation-1 dark:shadow-raised-1",
      1: "bg-md-surface-raised shadow-elevation-1 dark:shadow-raised-1",
      2: "bg-md-surface-raised shadow-elevation-2 dark:shadow-raised-2",
    },
  },
  defaultVariants: { raised: false },
})

type CardProps = React.ComponentProps<typeof ShadcnCard> & VariantProps<typeof cardVariants>

/** shadcn's Card, unchanged unless `raised` is set. Every shadcn Card prop passes through. */
function Card({ className, raised, ...props }: CardProps) {
  return (
    <ShadcnCard
      data-raised={raised ? (raised === true ? 1 : raised) : undefined}
      className={cn(cardVariants({ raised }), className)}
      {...props}
    />
  )
}

/** M3 headline-small: 24px / 32px regular; size="sm" cards use 18px / 24px. The size carries the hierarchy. */
function CardTitle({ className, ...props }: React.ComponentProps<typeof ShadcnCardTitle>) {
  return (
    <ShadcnCardTitle
      className={cn("text-2xl leading-8 font-normal group-data-[size=sm]/card:text-lg group-data-[size=sm]/card:leading-6", className)}
      {...props}
    />
  )
}

export { Card, CardTitle, cardVariants, type CardProps }
export { CardAction, CardContent, CardDescription, CardFooter, CardHeader } from "@/components/ui/card"
