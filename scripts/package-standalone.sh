#!/usr/bin/env bash
set -euo pipefail
app=.next/standalone
test -s "$app/server.js"
mkdir -p "$app/.next/static" "$app/public"
cp -R .next/static/. "$app/.next/static/"
cp -R public/. "$app/public/"
# Verify the running process serves this specific build, even if a port is busy.
cp .next/BUILD_ID "$app/.next/static/cardfilter-build.txt"
cp scripts/check-storage.sh "$app/check-storage.sh"
# A locally smoke-tested build may already contain runtime responses.
tar -czf cardfilter.tar.gz --exclude='./.next/server/route-cache' --exclude='./.storage-sample*' -C "$app" .
sha256sum cardfilter.tar.gz > cardfilter.tar.gz.sha256
