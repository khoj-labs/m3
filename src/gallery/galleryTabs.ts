import { LayoutDashboardIcon, PuzzleIcon, WrenchIcon, type LucideIcon } from "lucide-react"

export type Tab = {
  description: string
  Icon: LucideIcon
  label: string
  value: string
}

export const tabs: Tab[] = [
  { description: "Every component in src/components/ui, plus the boilerplate building blocks, in all variants and states.", Icon: PuzzleIcon, label: "Components", value: "components" },
  { description: "Boilerplate page-level pieces: layout chrome, headers, states and route guards.", Icon: LayoutDashboardIcon, label: "Page components", value: "page-components" },
  { description: "Boilerplate non-visual helpers: logging, analytics, errors, http and storage.", Icon: WrenchIcon, label: "Utils", value: "utils" },
]
