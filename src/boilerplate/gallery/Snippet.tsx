import CopyButton from "./CopyButton"

/** Sample usage with a copy button. */
export default function Snippet({ code }: { code: string }) {
  return (
    <div className="relative">
      <pre className="overflow-auto rounded-lg bg-md-surface-container-high p-3 pr-12 text-xs">{code}</pre>
      <CopyButton text={code} idleLabel="Copy snippet" className="absolute top-1.5 right-1.5" />
    </div>
  )
}
