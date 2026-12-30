#!/bin/sh
set -eu

exec buildberth run --project typeflux-homepage --profile npm-vite -- sh -ec '
  npm ci --prefer-offline
  npm run build
  printf "\nBuild output: %s/dist\n" "$PWD"
'
