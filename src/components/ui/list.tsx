/** List rows with icon, two-line text, trailing slot and dividers. Use when showing items to pick or navigate. */
import { useRender } from "@base-ui/react/use-render"
import type { VariantProps } from "class-variance-authority"
import * as React from "react"
import { listItemVariants } from "@/components/ui/list.variants"
import { cn } from "@/lib/utils"

function List({ className, dense, ...props }: React.ComponentProps<"ul"> & { dense?: boolean }) {
  return (
    <ul
      data-slot="list"
      data-dense={dense || undefined}
      className={cn("m-0 flex list-none flex-col gap-0.5 p-0 py-1", className)}
      {...props}
    />
  )
}

/**
 * Renders an <li> row. With `render` (for example `render={<button />}` or
 * `render={<a href="..." />}`), the element becomes the interactive row inside
 * the <li>, and the ListItem children become its children.
 */
function ListItem({
  className,
  interactive,
  selected,
  disabled,
  render,
  children,
  ...props
}: React.ComponentProps<"li"> &
  VariantProps<typeof listItemVariants> & { render?: useRender.ComponentProps<"button">["render"] }) {
  const row = useRender({
    defaultTagName: "div",
    render,
    props: {
      "aria-current": selected ? "true" : undefined,
      "aria-disabled": disabled || undefined,
      className: cn(listItemVariants({ interactive: interactive ?? true, selected, disabled }), className),
      children,
    },
  })
  if (render) {
    return (
      <li data-slot="list-item" className="list-none" {...props}>
        {row}
      </li>
    )
  }
  return (
    <li
      data-slot="list-item"
      aria-current={selected ? "true" : undefined}
      className={cn(listItemVariants({ interactive, selected, disabled }), className)}
      {...props}
    >
      {children}
    </li>
  )
}

function ListItemIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="list-item-icon"
      className={cn("flex size-6 shrink-0 items-center justify-center text-md-on-surface-variant [&_svg]:size-5 group-aria-[current=true]/list-item:text-md-on-secondary-container", className)}
      {...props}
    />
  )
}

function ListItemText({
  primary,
  secondary,
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & { primary: React.ReactNode; secondary?: React.ReactNode }) {
  return (
    <span data-slot="list-item-text" className={cn("flex min-w-0 flex-1 flex-col", className)} {...props}>
      <span className="truncate text-base leading-6">{primary}</span>
      {secondary && <span className="truncate text-sm text-md-on-surface-variant">{secondary}</span>}
    </span>
  )
}

function ListItemTrailing({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span data-slot="list-item-trailing" className={cn("ml-auto flex shrink-0 items-center gap-2 text-xs text-md-on-surface-variant", className)} {...props} />
  )
}

function ListSubheader({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li data-slot="list-subheader" role="presentation" className={cn("list-none px-4 pt-3 pb-1 text-sm font-medium text-md-primary", className)} {...props} />
  )
}

function ListDivider({ className, inset, ...props }: React.ComponentProps<"li"> & { inset?: boolean }) {
  return (
    <li data-slot="list-divider" role="separator" className={cn("my-1 h-px list-none bg-md-outline-variant", inset ? "ml-14" : "mx-0", className)} {...props} />
  )
}

export { List, ListItem, ListItemIcon, ListItemText, ListItemTrailing, ListSubheader, ListDivider, listItemVariants }
