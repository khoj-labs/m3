import { useEffect, useState } from "react"
import { Logger } from "@/boilerplate/utils/logger"

// The shape of public/catalog.json, written by scripts/registry-docs.mjs. Keys are alphabetical.
export type GalleryLink = { href: string; section: string; tab: string }

export type CatalogItem = {
  gallery: GalleryLink | null
  install: string
  kind: "boilerplate" | "component"
  m3Deps: string[]
  name: string
  npmDeps: string[]
  pulls: string
  shadcnDeps: string[]
  useWhen: string
}

export type SectionInstall = { install: string; m3Deps: string[] }

export type Catalog = {
  homepage: string
  install: string[]
  installNote: string
  items: CatalogItem[]
  name: string
  notMui: { body: string; title: string }
  repo: string
  rules: string[]
  sections: Record<string, SectionInstall>
  shadcn: { gallery: GalleryLink | null; install: string; name: string }[]
  summary: string
}

let pending: Promise<Catalog> | undefined

/** Fetches /catalog.json once per page load. A failure is logged and the next call tries again. */
export function loadCatalog(): Promise<Catalog> {
  pending ??= fetch("/catalog.json")
    .then((res) => {
      if (!res.ok) throw new Error(`catalog.json: HTTP ${res.status}`)
      return res.json() as Promise<Catalog>
    })
    .catch((error: unknown) => {
      pending = undefined
      Logger.error("LANDING-CATALOG-FAILED", error)
      throw error
    })
  return pending
}

export type CatalogState = { failed: boolean; catalog?: Catalog }

/** The catalog, or `failed` when it could not be fetched. Neither set means still loading. */
export function useCatalog(): CatalogState {
  const [state, setState] = useState<CatalogState>({ failed: false })
  useEffect(() => {
    let live = true
    loadCatalog().then(
      (catalog) => { if (live) setState({ catalog, failed: false }) },
      () => { if (live) setState({ failed: true }) },
    )
    return () => { live = false }
  }, [])
  return state
}
