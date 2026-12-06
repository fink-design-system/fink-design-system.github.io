#!/usr/bin/env bash
# Baut die drei Varianten der Nachmessung „Fink 0.1.7“ in einem leeren Ordner auf (Argument 1):
#   v016   @fink-ui/react 0.1.6 wie veröffentlicht (KoliBri 5.0.0-beta.3)
#   kol5   dasselbe, KoliBri per overrides auf 5.0.0-beta.5
#   sim017 kol5 plus die sideEffects-Liste in @fink-ui/components — die Simulation von Fink 0.1.7
# In kol5 und sim017 ersetzt ein Platzhalter den ToasterService, den KoliBri beta.5 nicht mehr hat
# (die Mess-App nutzt keine Toasts). Danach: node messen.cjs <ordner>
set -euo pipefail
ziel=$(realpath "$1")
hier=$(dirname "$(realpath "$0")")
mkdir -p "$ziel"
for v in v016 kol5 sim017; do
	rm -rf "${ziel:?}/$v" && mkdir -p "$ziel/$v" && cp -r "$hier/app/." "$ziel/$v/"
	overrides=''
	[ "$v" != v016 ] && overrides=',"overrides":{"@public-ui/components":"5.0.0-beta.5","@public-ui/react-v19":"5.0.0-beta.5"}'
	printf '{"name":"%s","private":true,"type":"module","dependencies":{"@fink-ui/react":"0.1.6","react":"19.2.0","react-dom":"19.2.0"},"devDependencies":{"vite":"7.1.12","@vitejs/plugin-react":"5.1.0","typescript":"5.9.3"}%s}\n' "$v" "$overrides" >"$ziel/$v/package.json"
	(cd "$ziel/$v" && npm install --no-audit --no-fund --loglevel=error)
	if [ "$v" != v016 ]; then
		sed -i "s#^import { ToasterService } from '@public-ui/components';#const ToasterService = { getInstance: () => ({ enqueue: () => undefined, closeAll: () => undefined }) };#" \
			"$ziel/$v/node_modules/@fink-ui/react/dist/index.mjs"
	fi
	if [ "$v" = sim017 ]; then
		node -e '
			const fs = require("fs"), f = process.argv[1], p = JSON.parse(fs.readFileSync(f, "utf8"));
			p.sideEffects = ["*.css", "./dist/cjs/**", "./dist/components/index.js", "./dist/esm/**", "./dist/fink/**", "./dist/index.cjs.js", "./dist/index.js", "./dist/loader/**"];
			fs.writeFileSync(f, JSON.stringify(p, null, 2) + "\n");' "$ziel/$v/node_modules/@fink-ui/components/package.json"
	fi
	(cd "$ziel/$v" && node node_modules/vite/bin/vite.js build --logLevel error)
done
