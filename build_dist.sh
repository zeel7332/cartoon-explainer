#!/usr/bin/env bash
# Builds the two shareable packages into ../../dist/
#   cartoon-explainer-plugin-<ver>.zip  : full Claude Code plugin (script + video skills, kit, examples)
#   cartoon-explainer-script-<ver>.zip  : the script skill alone, uploadable to the Claude app (Settings → Capabilities → Skills)
set -euo pipefail
cd "$(dirname "$0")"
VER=$(python3 -c "import json;print(json.load(open('.claude-plugin/plugin.json'))['version'])")
OUT="$(cd ../.. && pwd)/dist"; mkdir -p "$OUT"; TMP=$(mktemp -d)
# full plugin
mkdir -p "$TMP/cartoon-explainer" && rsync -a --exclude '*.env' --exclude '.env' --exclude '__pycache__' --exclude '.DS_Store' --exclude 'build_dist.sh' ./ "$TMP/cartoon-explainer/"
(cd "$TMP" && rm -f "$OUT/cartoon-explainer-plugin-$VER.zip" && zip -qr "$OUT/cartoon-explainer-plugin-$VER.zip" cartoon-explainer)
# standalone script skill
S="$TMP/cartoon-explainer-script"; mkdir -p "$S" && cp -R skills/script/. "$S/"
python3 - "$S/SKILL.md" <<'PY'
import sys,re
p=sys.argv[1]; s=open(p).read()
s=re.sub(r"^name: script$","name: cartoon-explainer-script",s,count=1,flags=re.M)
open(p,"w").write(s)
PY
find "$S" -name '__pycache__' -prune -exec rm -rf {} +
(cd "$TMP" && rm -f "$OUT/cartoon-explainer-script-$VER.zip" && zip -qr "$OUT/cartoon-explainer-script-$VER.zip" cartoon-explainer-script)
rm -rf "$TMP"; ls -la "$OUT"
