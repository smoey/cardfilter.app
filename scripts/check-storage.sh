#!/usr/bin/env bash
# Run from the packaged release as the PM2 account. Only the sample file is updated.
set -euo pipefail
cd "$(dirname "$0")"
cache=.next/server/route-cache
used=$(df -Pk . | awk 'NR==2 {gsub(/%/,"",$5); print $5}')
kib=0
if [[ -d $cache ]]; then kib=$(du -sk "$cache" | awk '{print $1}'); fi
[[ $used =~ ^[0-9]+$ && $kib =~ ^[0-9]+$ ]]
echo "Disk ${used}% used, active route cache $((kib / 1024)) MiB"
status=0
warn() { echo "::warning::$*"; status=1; }
if (( used >= 85 )); then
  warn "Critical disk usage: ${used}%"
elif (( used >= 75 )); then
  warn "High disk usage: ${used}%"
fi
if (( kib >= 1024 * 1024 )); then warn "Route cache exceeds 1 GiB"; fi

# A separate baseline per release avoids false growth across deployments.
now=$(date +%s)
sample=.storage-sample
if [[ -f $sample ]] && read -r last size < "$sample" &&
   [[ $last =~ ^[0-9]+$ && $size =~ ^[0-9]+$ ]]; then
  elapsed=$((now - last))
  if (( elapsed >= 0 && elapsed < 900 )); then exit "$status"; fi
  if (( elapsed >= 900 && (kib - size) * 3600 >= elapsed * 200 * 1024 )); then
    warn "Route cache grew by $(((kib - size) / 1024)) MiB in ${elapsed}s"
  fi
fi
echo "$now $kib" > "$sample.tmp"
mv "$sample.tmp" "$sample"
exit "$status"
