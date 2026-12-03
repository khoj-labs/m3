#!/bin/sh
# Creates a new app on m3-web: a shadcn Vite app (Base UI) with all of m3 installed into src/m3-web.
#
#   curl -fsSL https://m3.khojlabs.com/create-m3-app.sh | sh -s my-app
#
# Set M3_REGISTRY_URL to use another registry (for example a local build).
set -eu

NAME="${1:-}"
[ -n "$NAME" ] || { echo "usage: create-m3-app.sh <app-name>" >&2; exit 1; }
REGISTRY="${M3_REGISTRY_URL:-https://m3.khojlabs.com/r}"

# stdin is closed for the npx calls: under `curl | sh` it is the script itself, and a command that reads it hangs.
npx --yes shadcn@latest create -t vite -b base -p nova -n "$NAME" -y </dev/null
cd "$NAME"

# Install into one folder: the ui and utils aliases point at src/m3-web, and @m3 is the registry.
node -e '
const fs = require("fs")
const c = JSON.parse(fs.readFileSync("components.json", "utf8"))
c.aliases = { ...c.aliases, ui: "@/m3-web/ui", utils: "@/m3-web/lib/utils" }
c.registries = { ...c.registries, "@m3": process.argv[1] + "/{name}.json" }
fs.writeFileSync("components.json", JSON.stringify(c, null, 2) + "\n")
' "$REGISTRY"

npx shadcn@latest add @m3/all -y -o </dev/null

echo
echo "Done. m3 is in $NAME/src/m3-web and is read-only: read src/m3-web/UI-RULES.md, and tell your agent about it"
echo "in CLAUDE.md or AGENTS.md."
