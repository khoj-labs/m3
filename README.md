# m3-web

Material Design 3 components for React. [m3.khojlabs.com](https://m3.khojlabs.com)

<img width="250" height="150" alt="" src="https://github.com/user-attachments/assets/93bc64d6-3211-4a81-a95b-2c89c6c6e870" />

## What
1. m3 takes the 30 shadcn/ui components that map to Material UI's core set
2. adds the 11 that shadcn doesn't ship (Rating, Transfer List, FAB, List, Typography, Backdrop, App Bar, Paper, Bottom Navigation, Speed Dial, Stepper)
3. restyles all of them with M3 design tokens: tonal surface colors, pill and large radii, and a shared motion curve. Dark mode follows the system preference.
4. Adds every color, radius, font and easing value in **one file**, `src/theme.css`; you can change the look of the whole library by replacing that file.
5. Adds application boilerplate (`src/boilerplate`) from react-gold-tsx - page header, list page, empty and 404 pages, app shell with collapsible side nav, route guard, alerts, error boundary, and utilities: logger, analytics facade, HTTP client, localStorage cache and keys, API error codes

## Getting started

```sh
npm install
npm run dev
```

Then open `/` for the landing page: what m3 is, install steps, and a catalog of every item. Open `/gallery` for every component in all variants and states, plus tabs for the boilerplate's page components and utilities. Each gallery section shows its `npx shadcn add` line.

## Use m3 in your own app

m3 is a shadcn registry, for new apps and existing ones alike. You install pieces with the shadcn CLI, and you get fixes later by running the same command again. Start from any shadcn app on Base UI. To create a new one:

```sh
npx shadcn create -t vite -b base -p nova -n my-app
```

Then add the registry to your `components.json`:

```json
"registries": { "@m3": "https://m3.khojlabs.com/r/{name}.json" }
```

Then install the theme first, followed by whatever you want:

```sh
npx shadcn add @m3/theme @m3/all   # everything: components, boilerplate, theme
npx shadcn add @m3/theme @m3/fab @m3/http @m3/app-shell   # or just the pieces you want
```

The files are copied into your project, so they are yours to edit. Each item brings what it needs: `@m3/http` brings the logger, cache and error codes; `@m3/app-shell` brings the header, side nav and `react-router-dom`.

Put `@m3/theme` first the first time: the shadcn CLI only replaces your existing colors when a theme is the first item in the command. Dark mode uses the `.dark` class, so your theme toggle keeps working.

**Getting updates:** run the same `add` command again (`npx shadcn add @m3/all`, or the items you use). The CLI asks before overwriting files you changed. To see what changed first, add `--diff` (`npx shadcn add @m3/http --diff`). The gallery is not part of the registry; it lives at [m3.khojlabs.com/gallery](https://m3.khojlabs.com/gallery).

**Using an AI assistant?** Point it at [`https://m3.khojlabs.com/llms.txt`](https://m3.khojlabs.com/llms.txt), an index with one use-when line per item, or at [`llms-full.txt`](https://m3.khojlabs.com/llms-full.txt), which adds each item's exports, props and an example.

## Customize

### Theme

Ask your AI assistant to read [`docs/theming.md`](docs/theming.md) and make you a theme. Tell it your brand colors, mood, typeface and corner style.

### Boilerplate

API host, analytics, logging, errors, storage, navigation and auth are each set with one config call or prop. See [Configuring the boilerplate](docs/conventions.md#configuring-the-boilerplate), or point your assistant at [`llms-full.txt`](https://m3.khojlabs.com/llms-full.txt).

## Development

Commands and the six checks that must pass are in [`AGENTS.md`](AGENTS.md); code style and tooling gotchas are in [`docs/conventions.md`](docs/conventions.md).

## License

Apache License 2.0. See [LICENSE](LICENSE).

## Credits

m3 stands on the work of others. Thank you to all of the following.

**Design and source projects**

| Project | How it's used |
| --- | --- |
| [Material Design 3](https://m3.material.io) by Google | The design language and token system m3 implements. m3 is an independent project, not affiliated with or endorsed by Google. |
| [shadcn/ui](https://github.com/shadcn-ui/ui) by shadcn (MIT) | The component model, CLI and the 30 base components |
| [react-gold-tsx](https://github.com/Midnight-Coder/react-gold-tsx) by Midnight-Coder | Source of the boilerplate components, logger, analytics, error and HTTP utilities, rebuilt here on shadcn |

**Libraries**

| Library | License | Used for |
| --- | --- | --- |
| [Base UI](https://github.com/mui/base-ui) (`@base-ui/react`) | MIT | Accessible primitives behind every component |
| [Tailwind CSS](https://github.com/tailwindlabs/tailwindcss) | MIT | Styling |
| [tw-animate-css](https://github.com/Wombosvideo/tw-animate-css) | MIT | Enter/exit animation utilities |
| [class-variance-authority](https://github.com/joe-bell/cva) | Apache-2.0 | Component variants |
| [cn](https://github.com/shadcn-ui/cn) | MIT | Class name merging |
| [Lucide](https://github.com/lucide-icons/lucide) (`lucide-react`) | ISC | Icons |
| [Sonner](https://github.com/emilkowalski/sonner) by Emil Kowalski | MIT | Toasts |
| [next-themes](https://github.com/pacocoursey/next-themes) | MIT | Theme integration for Sonner |
| [React](https://github.com/react/react) and [React Router](https://github.com/remix-run/react-router) | MIT | UI and routing |
| [Vite](https://github.com/vitejs/vite) | MIT | Dev server and build |
| [TypeScript](https://github.com/microsoft/TypeScript) | Apache-2.0 | Types |
| [ESLint](https://github.com/eslint/eslint), [typescript-eslint](https://github.com/typescript-eslint/typescript-eslint), [eslint-plugin-import-x](https://github.com/un-ts/eslint-plugin-import-x), [oxlint](https://github.com/oxc-project/oxc) | MIT | Linting |

**Fonts** (via [Fontsource](https://github.com/fontsource/font-files), SIL Open Font License 1.1)

- [Geist](https://github.com/vercel/geist-font) by Vercel
- [Fraunces](https://github.com/undercasetype/Fraunces) by Undercase Type
