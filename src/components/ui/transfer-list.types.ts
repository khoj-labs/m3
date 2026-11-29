import type * as React from "react"

type TransferItem = { id: string; label: string; disabled?: boolean }

type TransferListProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> & {
  items: TransferItem[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  titles?: [string, string]
  /** ids currently in the right-hand list */
  value?: string[]
}

export type { TransferItem, TransferListProps }
