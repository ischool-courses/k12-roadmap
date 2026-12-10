#!/bin/sh
# Same job as fetch-lovable-assets.mjs, but needs only curl and perl,
# which every Mac already has. No Node.js required.
#
# Usage, from the project folder:
#   sh scripts/fetch-lovable-assets.sh https://v2-k12-roadmap.lovable.app

SITE="${1%/}"
case "$SITE" in
  http://*|https://*) ;;
  *) echo "Usage: sh scripts/fetch-lovable-assets.sh https://your-project.lovable.app"; exit 1 ;;
esac

total=0; ok=0; failed=""
for pointer in $(find src -name "*.asset.json"); do
  total=$((total + 1))
  url=$(perl -ne 'print $1 if /"url"\s*:\s*"([^"]+)"/' "$pointer")
  target="${pointer%.asset.json}"
  if curl -fsSL --max-time 900 --retry 2 -o "$target" "$SITE$url"; then
    pname=$(basename "$pointer")
    rname=$(basename "$target")
    for f in $(grep -rl --include='*.ts' --include='*.tsx' "$pname" src); do
      PNAME="$pname" RNAME="$rname" perl -0pi -e '
        my ($p, $r) = (quotemeta $ENV{PNAME}, $ENV{RNAME});
        my @names;
        s{import\s+(\w+)\s+from\s+(["\x27])([^"\x27]*)$p\2;?}{push @names, $1; "import $1 from $2$3$r$2;"}ge;
        for my $n (@names) { s/\b\Q$n\E\.url\b/$n/g }
      ' "$f"
    done
    rm "$pointer"
    ok=$((ok + 1))
    echo "✓ $target"
  else
    rm -f "$target"
    failed="$failed\n  $pointer"
  fi
done

echo ""
echo "$ok of $total images downloaded."
if [ -n "$failed" ]; then
  printf "Not downloaded (check the site address, then run again):%b\n" "$failed"
  exit 1
fi
