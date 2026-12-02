## aec5f64cee0256aca

- task: add a raised card surface to m3-web. New `--md-surface-raised` role (light = container-lowest, dark = container-high) in theme.css and both themes, `bg-md-surface-raised` in index.css, a `RaisedCard` wrapper (cva, composes Card, elevation-1 shadow), contrast pairs in check-theme, docs, changelog, gallery section.
- learnings: new `--md-*` roles flow into the generated `@m3/theme` item with no builder change. `registry/d2-theme-items` does not exist locally or on origin. Light mode cannot lift by tone (page 0.985 vs white), so the shadow plus ring carries it. Browser dark: raised oklch(0.25) vs card oklch(0.19) on page oklch(0.17). The 120-char max-len applies to the use-when line.
- friction: the missing branch; macOS sed has no `1s` in-place form (used perl); I could not switch the browser to light mode, so light was not seen.
- friction_pct: 10
- cost: about $0.58 (Sonnet, both phases: 1.02M cache-read, 139k cache-write, 13k output tokens; worked out by the coordinator from the subagent log)

### Follow-up: tonal elevation and gallery spacing
- learnings: a role that is an alias in the light block (`--md-surface-raised: var(--md-surface-raised-1)`) follows the dark override of level 1 with no dark entry. A perl substitution matched the wrong line in check-theme.mjs and broke a pairs row; always re-read after a scripted edit. Spacing was committed first, in its own commit, as Sagar asked.
- friction: the order and scope changed three times (rebase, spacing first, no browser); I never rebased or ran `npm ci`. An old Chrome tab from phase 2 was not in my tab group and could not be closed.
- friction_pct: 25
- browser check: done by Sagar
- cost: about $0.43 for this follow-up (about $1.01 for the agent in total; worked out by the coordinator from the subagent log)

### Follow-up: M3Card (replaces RaisedCard)
- learnings: M3's own answer to dashboard tiles is the filled type: container-highest is darker than the page in light and lighter in dark, so no new token is needed. `cn` is tailwind-merge, so `ring-0` replaces Card's `ring-1`; custom shadow classes are not merged, so each variant sets exactly one shadow.
- friction: the direction changed five times (raised token, tonal levels, tile canvas, M3 types); scripted perl edits to check-theme.mjs corrupted a pairs row twice, so I now edit with python and run all checks before committing. A first commit once failed lint; this one was checked first. `npm test` does not exist.
- friction_pct: 30
- cost: about $0.55 for this round, including the stopped tile-canvas attempt (about $1.56 for the agent in total; worked out by the coordinator from the subagent log)
