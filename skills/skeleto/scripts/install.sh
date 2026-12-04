#!/bin/sh
# Installs Skeleto and skeleto-explorer into the application in the current directory, built from the repository this skill lives in.
# Both packages are packed into ./vendor and installed from there, so the application keeps the exact versions it was built against.
# The explorer gives the application the `skeleto-explorer` command (check, build, id).
set -e
here=$(cd "$(dirname "$0")" && pwd -P)
repo=$(cd "$here/../../.." && pwd -P)
app=$(pwd -P)

[ -f "$app/package.json" ] || npm init -y >/dev/null
npm pkg set type=module >/dev/null

(cd "$repo" && npm install --silent && npm run --silent build)
version=$(node -p "require('$repo/package.json').version")
explorer=$(node -p "require('$repo/packages/explorer/package.json').version")
mkdir -p "$app/vendor"
(cd "$repo" && npm pack --silent --pack-destination "$app/vendor" >/dev/null)
(cd "$repo/packages/explorer" && npm pack --silent --pack-destination "$app/vendor" >/dev/null)
npm install "./vendor/skeleto-$version.tgz" "./vendor/skeleto-explorer-$explorer.tgz"
npm install --save-dev tsx typescript @types/node
echo "skeleto $version and skeleto-explorer $explorer installed from $repo"
