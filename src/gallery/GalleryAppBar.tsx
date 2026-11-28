import { BoxesIcon } from "lucide-react"
import { AppBar, AppBarActions, AppBarLeading, AppBarTitle } from "@/components/ui/app-bar"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Typography } from "@/components/ui/typography"
import { GithubIcon } from "./GithubIcon"

const repoUrl = "https://github.com/khoj-labs/m3"

export function GalleryAppBar({ elevated }: { elevated: boolean }) {
  return (
    <AppBar position="sticky" color="container" elevated={elevated}>
      <AppBarLeading className="gap-3">
        <a href="https://khojlabs.com" target="_blank" rel="noreferrer" aria-label="Khoj Labs" className="rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
          <img src="https://res.cloudinary.com/ujyfil6v/image/upload/v1794861666/favicon.svg" alt="" className="size-10 rounded-lg" />
        </a>
        <Separator orientation="vertical" className="min-h-full" />
        <span aria-hidden className="grid size-10 place-items-center rounded-full bg-md-primary-container text-md-on-primary-container">
          <BoxesIcon className="size-5" />
        </span>
      </AppBarLeading>
      <AppBarTitle>M3</AppBarTitle>
      <AppBarActions>
        <Typography variant="caption" tone="muted">v {__APP_VERSION__}</Typography>
        <Button variant="ghost" size="icon-lg" className="rounded-full" aria-label="m3 on GitHub" nativeButton={false} render={<a href={repoUrl} target="_blank" rel="noreferrer" />}>
          <GithubIcon />
        </Button>
      </AppBarActions>
    </AppBar>
  )
}
