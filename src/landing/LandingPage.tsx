import Spinner from "@/boilerplate/common/Spinner"
import { AppBar, AppBarActions, AppBarTitle } from "@/components/ui/app-bar"
import { Paper } from "@/components/ui/paper"
import { Typography } from "@/components/ui/typography"
import { useCatalog } from "./catalog"
import { LandingBody } from "./LandingBody"
import { LandingLinks } from "./LandingLinks"

/** The `/` page: what m3 is, how to install it and the catalog. Everything comes from /catalog.json. */
export default function LandingPage() {
  const { catalog, failed } = useCatalog()
  return (
    <div className="min-h-svh">
      <AppBar position="sticky" color="container">
        <AppBarTitle>M3</AppBarTitle>
        <AppBarActions>
          <Typography variant="caption" tone="muted">v {__APP_VERSION__}</Typography>
        </AppBarActions>
      </AppBar>
      <main className="mx-auto flex max-w-4xl flex-col gap-8 px-4 pt-6 pb-16">
        <LandingLinks />
        {catalog && <LandingBody catalog={catalog} />}
        {failed && (
          <Paper variant="outlined" elevation={0} className="flex flex-col gap-2 p-4">
            <Typography variant="title">The catalog could not be loaded</Typography>
            <Typography tone="muted">The install commands come from /catalog.json, which did not load. The visual gallery at /gallery still works.</Typography>
          </Paper>
        )}
        {!catalog && !failed && <Spinner />}
      </main>
    </div>
  )
}
