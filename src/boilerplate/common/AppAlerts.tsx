/** Toast provider plus useAppAlerts().addAlert. Use when any part of the app must show a transient notification. */
import { createContext, useContext, useMemo, type ReactNode } from "react"
import { toast } from "sonner"
import { ErrorCodes } from "@/boilerplate/utils/errorCodes"
import { Logger } from "@/boilerplate/utils/logger"
import { Toaster } from "@/components/ui/sonner"

export type AppAlert = {
  message: string;
  type: "success" | "info" | "warning" | "error";
  duration?: number
}
type Ctx = { addAlert: (alert: AppAlert) => void }

const AppAlertsCtx = createContext<Ctx>({
  addAlert: (alert) => Logger.warn(`${ErrorCodes.common.missingProvider} (addAlert outside <AppAlerts>)`, alert),
})

/**
 * Errors/warnings stay at top-right until dismissed;
 * success/info appear bottom-left for 5s.
 */
export default function AppAlerts({ children }: { children: ReactNode }) {
  const value = useMemo<Ctx>(
    () => ({
      addAlert: ({ type, message, duration }) => {
        const sticky = type === "error" || type === "warning"
        toast[type](message, {
          closeButton: true,
          duration: duration ?? (sticky ? Infinity : 5000),
          position: sticky ? "top-right" : "bottom-left",
        })
      },
    }),
    []
  )
  return (
    <AppAlertsCtx.Provider value={value}>
      {children}
      <Toaster />
    </AppAlertsCtx.Provider>
  )
}

export const useAppAlerts = () => useContext(AppAlertsCtx)
export { AppAlertsCtx }
