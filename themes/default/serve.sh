#! /usr/bin/env bash
set -e

THEME_DIR="$(cd "$(dirname "$0")" && pwd)"

export THEME_MODULE="$THEME_DIR/dist"
export THEME_EXPORT=FINK
export THEME_CSS="$THEME_DIR/inject-assets.css"

# Seit KoliBri 5 bringt @public-ui/visual-tests die Vorschau-App mit (app/). Sie liest THEME_MODULE / THEME_EXPORT /
# THEME_CSS und zeigt die Beispiel-App nur mit diesem Theme.
cd "$THEME_DIR/node_modules/@public-ui/visual-tests"
npx vite --config app/vite.config.ts --open
