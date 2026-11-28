export const Pre = ({ children }: { children: React.ReactNode }) => (
  <pre className="max-h-64 overflow-auto rounded-lg bg-md-surface-container-high p-3 text-xs">{children}</pre>
)

export const prettyJson = (value: unknown) => JSON.stringify(value, null, 2)
