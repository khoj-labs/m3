import { Button } from "@/components/ui/button"

const links = [
  { href: "/gallery", label: "Visual gallery" },
  { href: "/llms.txt", label: "llms.txt" },
  { href: "/llms-full.txt", label: "llms-full.txt" },
  { href: "https://github.com/khoj-labs/m3-web", label: "GitHub" },
]

/** The places to go next: the gallery, the two llms files and the repository. */
export function LandingLinks() {
  return (
    <nav aria-label="Links" className="flex flex-wrap gap-2">
      {links.map(({ href, label }) => (
        <Button key={href} variant="outline" nativeButton={false} render={<a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" />}>
          {label}
        </Button>
      ))}
    </nav>
  )
}
