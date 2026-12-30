#!/bin/sh
set -eu

exec buildberth run --project typeflux-homepage --profile npm-vite --keep node_modules -- sh -ec '
  node scripts/install-buildberth-deps.mjs
  npm run build
  printf "\nBuild output: %s/dist\n" "$PWD"
'
