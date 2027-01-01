#!/bin/sh
set -eu

case "${1:-build}" in
  build|test) task="${1:-build}" ;;
  *) printf '%s\n' 'Usage: build-with-buildberth.sh [build|test]' >&2; exit 2 ;;
esac

exec buildberth run --project typeflux-homepage --profile npm-vite --keep node_modules -- sh -ec '
  node scripts/install-buildberth-deps.mjs
  if [ "$1" = test ]; then
    npm run test:native
  else
    npm run build
    printf "\nBuild output: %s/dist\n" "$PWD"
  fi
' build-with-buildberth "$task"
