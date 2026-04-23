#!/bin/bash
# paper-to-course — build.sh
# Assembles index.html from _base.html + modules/*.html + _footer.html.
# Run from the course directory: cd course-name && bash build.sh

set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
cd "$here"

if [ ! -f _base.html ]; then
  echo "error: _base.html not found in $here" >&2
  exit 1
fi
if [ ! -f _footer.html ]; then
  echo "error: _footer.html not found in $here" >&2
  exit 1
fi
if [ ! -d modules ]; then
  echo "error: modules/ directory not found in $here" >&2
  exit 1
fi

module_files=$(ls modules/*.html 2>/dev/null | sort)
if [ -z "$module_files" ]; then
  echo "error: no module HTML files found in modules/" >&2
  exit 1
fi

module_count=$(printf '%s\n' "$module_files" | wc -l | tr -d ' ')

# Split _base.html at the two markers without heredoc (safe for any content).
# head_part  = everything before <!-- MODULES -->
# mid_part   = between <!-- MODULES --> and <!-- FOOTER -->
# tail_part  = everything after <!-- FOOTER -->
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

awk '
  /<!-- MODULES -->/ { close("'"$tmp"'/head"); out="'"$tmp"'/mid"; next }
  /<!-- FOOTER -->/  { close(out); out="'"$tmp"'/tail"; next }
  { if (!out) out="'"$tmp"'/head"; print > out }
' _base.html

# Fail if markers were missing (head file will be the whole _base.html and mid/tail will be absent).
if [ ! -f "$tmp/mid" ] || [ ! -f "$tmp/tail" ]; then
  echo "error: _base.html must contain both <!-- MODULES --> and <!-- FOOTER --> markers" >&2
  exit 1
fi

out="index.html"
{
  cat "$tmp/head"
  echo "$module_files" | while IFS= read -r f; do cat "$f"; echo; done
  cat "$tmp/mid"
  cat _footer.html
  cat "$tmp/tail"
} > "$out"

bytes=$(wc -c < "$out" | tr -d ' ')
echo "Built $out ($module_count modules, $bytes bytes)"
