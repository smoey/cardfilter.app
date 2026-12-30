#!/usr/bin/env bash
# Run on a Linux host as the dedicated PM2 user. Never build or install here.
set -euo pipefail
umask 027
# Find user-installed PM2 even in a non-interactive SSH session.
export PATH="$HOME/.local/bin:$PATH"
id=${1:?missing release id}
port=${2:-3100}
[[ $id =~ ^[0-9]+-[0-9]+$ && $port =~ ^[1-9][0-9]{3,4}$ ]] && ((port >= 1024 && port <= 65535)) || exit 2
root="$HOME/cardfilter-standalone"
upload="$root/incoming/$id"
app=cardfilter-standalone
cd "$root"
pm2_cmd() { command pm2 "$@" </dev/null 9>&-; }
exec 9>.deploy.lock
flock -n 9 || { echo "Deployment already in progress" >&2; exit 1; }
trap 'rm -rf -- "$upload"' EXIT
for tool in node pm2 curl sha256sum tar; do command -v "$tool" >/dev/null; done
node -e 'if(process.platform !== "linux" || process.arch !== "x64" || process.versions.node.split(".")[0] !== "22" || !process.report.getReport().header.glibcVersionRuntime) process.exit(1)'
(cd "$upload" && sha256sum -c cardfilter.tar.gz.sha256)
mkdir -p releases
previous=$(readlink current || true)
if [[ -n $previous ]]; then
  [[ $previous =~ ^releases/[0-9]+-[0-9]+$ && -s $previous/server.js ]]
elif pm2_cmd describe "$app" >/dev/null 2>&1; then
  echo "Refusing to replace an unmanaged PM2 process" >&2
  exit 1
fi
mkdir "releases/$id"
cleanup() {
  rm -rf -- "$upload"
  if [[ $(readlink current || true) != "releases/$id" ]]; then
    rm -rf -- "releases/$id"
  fi
}
trap cleanup EXIT
tar -xzf "$upload/cardfilter.tar.gz" -C "releases/$id"
test -s "releases/$id/server.js"
test -s "releases/$id/.next/static/cardfilter-build.txt"
echo "$port" > "releases/$id/port"
bytes=$(wc -c < "$upload/cardfilter.tar.gz")
echo "$bytes" > "releases/$id/archive-bytes"
if [[ -n $previous && -f $previous/archive-bytes ]]; then
  old=$(cat "$previous/archive-bytes")
  if [[ $old =~ ^[0-9]+$ ]] && (( bytes * 100 > old * 120 )); then
    echo "::warning::Release archive grew by over 20% ($old to $bytes bytes)"
  fi
fi
# PM2 keeps one stable entry point across atomic symlink switches.
cat > launch.cjs <<'JS'
const fs = require('node:fs')
process.chdir(fs.realpathSync(__dirname + '/current'))
process.env.HOSTNAME = '127.0.0.1'
process.env.PORT = fs.readFileSync('port', 'utf8').trim()
process.env.NODE_ENV = 'production'
require(process.cwd() + '/server.js')
JS

activate() {
  ln -sfn "$1" current.new && mv -Tf current.new current || return 1
  if pm2_cmd describe "$app" >/dev/null 2>&1; then
    pm2_cmd restart "$app" || return 1
  else
    pm2_cmd start "$root/launch.cjs" --name "$app" --cwd "$root" --time || return 1
  fi
  local url="http://127.0.0.1:$(cat current/port)" expected
  expected=$(cat current/.next/static/cardfilter-build.txt)
  for attempt in {1..20}; do
    if [[ $(curl -fs --max-time 2 "$url/_next/static/cardfilter-build.txt") == "$expected" ]] &&
       curl -fs --max-time 5 "$url/zh" -o /dev/null; then
      return 0
    fi
    sleep 1
  done
  return 1
}

if ! activate "releases/$id"; then
  echo "Release failed health check" >&2
  if [[ -n $previous ]]; then
    activate "$previous" || { echo "Rollback failed" >&2; exit 1; }
    echo "Restored $previous"
  else
    pm2_cmd delete "$app" || true
    unlink current
  fi
  exit 1
fi
pm2_cmd save
for dir in releases/*; do
  [[ $dir =~ ^releases/[0-9]+-[0-9]+$ && $dir != "releases/$id" && $dir != "$previous" ]] || continue
  rm -rf -- "$dir"
done

# Keep the rollback build, but discard its regenerable runtime responses only
# after PM2 has switched and the new release has passed both health checks.
if [[ -n $previous && $previous != "releases/$id" && $(readlink current) == "releases/$id" ]]; then
  cache="$previous/.next/server/route-cache"
  if [[ -d $cache && $(realpath "$cache") == "$(pwd -P)/$cache" ]]; then
    du -sh -- "$cache" || true
    rm -rf -- "$cache" || echo "::warning::Could not clear inactive cache $cache"
  fi
fi
df -h .
bash current/check-storage.sh || echo "::warning::Review storage monitor output"
