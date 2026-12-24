#!/usr/bin/env bash
# 把 tool/maketext/out/ 底下的檔案傳到 xlfont.maketext.io ( Cloudflare R2, bucket xlfont ), key 同相對路徑.
#   ./tool/maketext/put-xlfont.sh fun                    # 整個趣味字型 ( build-font-fun.py 的產出 )
#   ./tool/maketext/put-xlfont.sh fun/selfont-bopo       # 一款
# 用 wrangler ( 要先 npx wrangler login ). 一個檔案一次 put, 數千個檔案要跑一陣子; 同時跑 8 個.
set -euo pipefail
root="$(cd "$(dirname "$0")" && pwd)/out"
bucket=xlfont
wrangler="npx wrangler@4.152.0"
[ $# -ge 1 ] || { echo "usage: $0 <path under tool/maketext/out> ..."; exit 1; }
put() {
  f="$1"; key="${f#"$root"/}"
  case "$f" in
    *.woff2) type=font/woff2 ;; *.woff) type=font/woff ;; *.ttf) type=font/ttf ;;
    *.txt) type="text/plain; charset=utf-8" ;; *.zip) type=application/zip ;; *.json) type=application/json ;;
    *) type=application/octet-stream ;;
  esac
  if $wrangler r2 object put "$bucket/$key" --file "$f" --content-type "$type" \
    --cache-control "public, max-age=86400" --remote > /dev/null 2>&1; then echo "put $key"; else echo "FAILED $key"; fi
}
export -f put; export root bucket wrangler
log=$(mktemp)
for arg in "$@"; do
  p="$root/${arg#/}"
  [ -e "$p" ] || { echo "not found: $p"; exit 1; }
  find -L "$p" -type f ! -name ".*" | sort | xargs -P 8 -I{} bash -c 'put "$1"' _ {} | tee -a "$log"
done
# 失敗的列出來, 重跑那幾個就好
if grep -q FAILED "$log"; then echo "$(grep -c FAILED "$log") failed:"; grep FAILED "$log"; rm "$log"; exit 1; fi
rm "$log"
