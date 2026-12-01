## aec5f64cee0256aca

- task: add a raised card surface to m3-web. New `--md-surface-raised` role (light = container-lowest, dark = container-high) in theme.css and both themes, `bg-md-surface-raised` in index.css, a `RaisedCard` wrapper (cva, composes Card, elevation-1 shadow), contrast pairs in check-theme, docs, changelog, gallery section.
- learnings: new `--md-*` roles flow into the generated `@m3/theme` item with no builder change. `registry/d2-theme-items` does not exist locally or on origin. Light mode cannot lift by tone (page 0.985 vs white), so the shadow plus ring carries it. Browser dark: raised oklch(0.25) vs card oklch(0.19) on page oklch(0.17). The 120-char max-len applies to the use-when line.
- friction: the missing branch; macOS sed has no `1s` in-place form (used perl); I could not switch the browser to light mode, so light was not seen.
- friction_pct: 10
- cost: about $0.58 (Sonnet, both phases: 1.02M cache-read, 139k cache-write, 13k output tokens; worked out by the coordinator from the subagent log)
