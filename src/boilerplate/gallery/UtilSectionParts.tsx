import { Label } from "@/components/ui/label"

export const Pre = ({ children }: { children: React.ReactNode }) => (
  <pre className="max-h-64 overflow-auto rounded-lg bg-md-surface-container-high p-3 text-xs">{children}</pre>
)

export const json = (value: unknown) => JSON.stringify(value, null, 2)

export function Field({ children, id, label }: { children: React.ReactNode; id: string; label: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  )
}
