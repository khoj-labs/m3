/** NavItem type for the side nav and menus. Use when defining the navigation entries passed to AppShell. */
import type { LucideIcon } from "lucide-react"

export type NavItem = {
  Icon: LucideIcon
  name: string
  /** Router path. */
  to: string
  /** Shows a "Create New" button in PageHeader when set. */
  createLink?: string
}
