#!/usr/bin/env python3
# 趣味字型 ( /font/fun/ ) 的字型檔與資料. 目前只有「密碼字型」系列 ( selfont 專案, xlfont/selfont 的 npm run package 產生的 dist/maketext ).
# 每款字型輸出到 tool/maketext/out/fun/<slug>/ ( slug 例: selfont-bopo, 即 ttf 的檔名 ):
#   - 1.woff, 2.woff ... 與 charmap.txt: @xlfont/load 的分割格式 ( 見 xlfont-split.py ), 頁面依文字載入
#   - <slug>.zip: 下載用 ( ttf + woff2 + OFL.txt ), OFL.txt 另外也放一份
# 資料 ( selfont 的 meta.json, 加上 zip 的大小 ) 寫到 frontend/web/src/font-fun/cipher.json.
# out/fun 用 tool/maketext/put-xlfont.sh 上傳到 xlfont.maketext.io/fun/ ( R2 bucket xlfont );
# 本機 frontend/web/static/assets/fun 連到 out/fun ( 不進 git ), 後端看到它就用本機的.
# 用 fontcraft 的 venv 執行:
#   ../fontcraft/.venv/bin/python tool/maketext/build-font-fun.py [selfont 的 dist/maketext] [slug ...]
import json, os, shutil, subprocess, sys, zipfile
from concurrent.futures import ThreadPoolExecutor

here = os.path.dirname(os.path.abspath(__file__))
src = os.path.expanduser(sys.argv[1] if len(sys.argv) > 1 else '~/workspace/xlfont/selfont/dist/maketext')
only = sys.argv[2:]
out = os.path.join(here, 'out/fun')
meta = json.load(open(os.path.join(src, 'meta.json'), encoding='utf-8'))
lic = os.path.join(src, meta['license']['file'])

def build(f):
  ttf = os.path.join(src, f['files']['ttf']['path'])
  woff2 = os.path.join(src, f['files']['woff2']['path'])
  slug = os.path.splitext(os.path.basename(ttf))[0]
  d = os.path.join(out, slug)
  if not only or slug in only:
    shutil.rmtree(d, ignore_errors=True)
    # 第一個子集 500 字 ( 範例句與常用字 ), 其它每檔 100 字
    r = subprocess.run([sys.executable, os.path.join(here, 'xlfont-split.py'), ttf, d, '-c', '500'], capture_output=True, text=True)
    if r.returncode: raise Exception(r.stderr)
    print(r.stdout.strip(), flush=True)
    shutil.copy(lic, os.path.join(d, 'OFL.txt'))
    with zipfile.ZipFile(os.path.join(d, slug + '.zip'), 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
      for p in [ttf, woff2, lic]: z.write(p, os.path.join(slug, os.path.basename(p)))
  z = os.path.join(d, slug + '.zip')
  f['slug'] = slug
  f['files'] = {'zip': {'path': slug + '/' + slug + '.zip', 'bytes': os.path.getsize(z)}, 'xl': {'path': slug}}
  return f

with ThreadPoolExecutor(4) as ex: meta['fonts'] = list(ex.map(build, meta['fonts']))
meta['license']['file'] = meta['fonts'][0]['slug'] + '/OFL.txt'
dst = os.path.join(here, '../../frontend/web/src/font-fun/cipher.json')
os.makedirs(os.path.dirname(dst), exist_ok=True)
json.dump(meta, open(dst, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
print('done:', dst)
