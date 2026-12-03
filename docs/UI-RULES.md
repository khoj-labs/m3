# UI-RULES: m3-web components in this repo

This repo uses **m3-web**, a shared UI platform owned by another team. Some files here are copies of m3-web's files. You may read them and use them. **You may not edit them.**

## Which files are m3-owned

Everything under **`src/m3-web/`** is m3-owned, and nothing else is. The folder is the boundary: if a file is in it, it came from m3-web; if a file is outside it, it is this product's.

The m3 theme tokens are the one exception: the registry writes them into the product's stylesheet, not into `src/m3-web/`. Treat the token block that `@m3/theme` installed (the `--md-*` variables) as m3-owned too.

Moving a file out of `src/m3-web/` is a decision to fork it. Do not do that to get around the rules; ask first.

## Rules

1. **Never edit, add or delete an m3-owned file.** Not a color, not a prop, not a typo, not "just this once"; not a new file in `src/m3-web/`, not a removed one. The next sync overwrites your change, and the product is then different from every other product. The only exception is a sync (below).
2. **Build on top instead.** Compose m3 components in product code (outside `src/m3-web/`), pass `className` and props, wrap them in your own component. Product-specific UI lives in the product's own folders.
3. **Never hard-code colors, radii, fonts, easing or durations** in product code. Use the m3 tokens (`bg-md-primary-container`, `text-md-on-surface`, `rounded-xl`, `shadow-elevation-2`, `ease-emphasized`).
4. **If m3 is missing something or is wrong, do not patch it here. Open an issue** on https://github.com/khoj-labs/m3-web (`gh issue create --repo khoj-labs/m3-web`): use the headings "What is needed or wrong", "Where it matters" (describe it; do not paste product code or secrets), "What the product did instead" and "m3-web release in use". Use the product's own code as a stopgap, never an edit to an m3 file.

## Upgrading m3-web

`@m3/all` is the supported way to update: it installs the theme, every component and all the boilerplate in one step. Do not update items one at a time; that leaves the product on a mix of releases.

Only the user starts an upgrade. You may suggest one: if you have a reason to think the product is behind (an issue you filed under rule 4 was closed, or the user mentions a new m3 release), ask whether they want to upgrade, and wait for a yes. To check, read the changelog releases dated after the last commit that touched `src/m3-web/` (step 2 below); if there are any, suggest the upgrade. Do not start the steps below on your own.

Do the upgrade in its own git worktree, and do not combine it with any product change.

1. **Start clean.** Create a new worktree on a new branch, for example `git worktree add ../<repo>-sync-m3-web -b sync-m3-web`, and work only there. Give it its own dependency install; never symlink `node_modules` from the main checkout.
2. **Check what is new.** Read m3-web's published `CHANGELOG.md` on GitHub (https://github.com/khoj-labs/m3-web/blob/main/CHANGELOG.md); fetch it, do not clone m3-web, and do not read a local checkout, which may be stale. Look at every release dated after the last commit that touched `src/m3-web/` (`git log -1 --format=%cd -- src/m3-web`), in particular breaking changes and removed items.
3. **Sync.** `npx shadcn add @m3/all --overwrite`. It replaces every m3-owned file with the latest copy. If the CLI prompts, check `npx shadcn add --help` for the flag that fits.
4. **Install packages.** Run the package manager's install command: the sync can add or bump dependencies.
5. **Read the diff.** `git diff`. Check three things:
   - **A hunk that undoes a local edit** to an m3-owned file. Someone broke rule 1 earlier. Do not re-apply it: list it for the human, with the file and the lines.
   - **The theme.** `@m3/all` replaces the app's colors. If this product has its own theme values, confirm they survived, or were kept in a separate file that the sync didn't touch.
   - **Files m3 removed or renamed.** `add` does not delete files that no longer exist upstream. List any file in `src/m3-web/` that is not in the new release and that nothing imports; ask before deleting it.
6. **Fix what the upgrade broke, in product code only.** Run the product's own checks (lint, typecheck, tests, build). If an m3 component's props or behavior changed, update the call sites in the product. If you can't fix a failure without editing an m3-owned file, stop: that is rule 4.
7. **Commit the sync on its own.** One commit that holds only the m3 changes, and say in the message that it is mechanical. Put call-site fixes in a separate commit after it. In the PR description, list what changed in m3 (from the changelog), what you changed in the product, and anything from step 5 the human needs to decide.

## One-time setup (a human does this)

1. In `components.json`, point the aliases into the m3 folder so everything installs there (a product that already has its own `src/components/ui` keeps it for product code):

   ```json
   "aliases": { "ui": "@/m3-web/ui", "utils": "@/m3-web/lib/utils" }
   ```

2. Add this to the repo's `CLAUDE.md` or `AGENTS.md`:

   ```
   src/m3-web/ is m3-web's code and is read-only here. Read src/m3-web/UI-RULES.md before touching anything in it,
   and before upgrading m3-web.
   ```

3. Optionally add `/src/m3-web/` to `.github/CODEOWNERS`, so that a change there needs the m3 owner's review.
