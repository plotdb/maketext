#!/usr/bin/env python3
# 把大字型切成 @xlfont/load ( xfl ) 的分割格式, 給 xfl.load({path}) 依文字載入需要的部份:
#   <out>/1.woff ( 最常用的字 ), 2.woff, 3.woff ... ( 其它的字, 每檔 -s 字 ) 與 charmap.txt
#   ( 第 i 行是第 i 個子集的字碼, 16 進位, 空白隔開 ). xfl 只載入 .woff, 不產生 .woff2.
# 字的順序同 xfl 的 npx xfl: 先 ASCII / Latin-1 與全形標點, 再依字頻 ( @xlfont/load 的 tool/data/word-frequency.csv ),
# 其它的字依字碼. 用 fontTools 切 ( 不用 xfl 的 opentype.js ): 共用 / 組合的字形會保留, 不會攤平或整批塞進 1.woff.
# 用 fontcraft 的 venv 執行:
#   ../fontcraft/.venv/bin/python tool/maketext/xlfont-split.py <font> <out-dir> [-c 1500] [-s 100]
import argparse, io, os, sys
from fontTools.ttLib import TTFont
from fontTools import subset

here = os.path.dirname(os.path.abspath(__file__))
freq_file = os.path.join(here, '../../frontend/web/node_modules/@xlfont/load/tool/data/word-frequency.csv')

ap = argparse.ArgumentParser()
ap.add_argument('font')
ap.add_argument('out')
ap.add_argument('-c', type=int, default=1500, help='第一個子集 ( 最常用的字 ) 的字數')
ap.add_argument('-s', type=int, default=100, help='其它子集的字數')
args = ap.parse_args()

data = open(args.font, 'rb').read()
codes = set(TTFont(io.BytesIO(data), lazy=True).getBestCmap().keys())

order = [c for lo, hi in [(0, 0xff), (0xff00, 0xffef)] for c in range(lo, hi + 1)]
for line in open(freq_file, encoding='utf-8').read().split('\n')[1:]:
  w = line.split(',')
  if len(w) >= 2 and w[0]: order.append(ord(w[0][0]))
seen, ordered = set(), []
for c in order + sorted(codes):
  if c in codes and c not in seen:
    seen.add(c)
    ordered.append(c)

sets = [ordered[:args.c]] + [ordered[i:i + args.s] for i in range(args.c, len(ordered), args.s)]
os.makedirs(args.out, exist_ok=True)
opt = subset.Options()
opt.layout_features = []
opt.name_IDs = ['*']
opt.notdef_outline = True
opt.hinting = False
opt.drop_tables += ['DSIG']
total = 0
for i, s in enumerate(sets):
  font = TTFont(io.BytesIO(data), lazy=True)
  sub = subset.Subsetter(options=opt)
  sub.populate(unicodes=s)
  sub.subset(font)
  font.flavor = 'woff'
  f = os.path.join(args.out, '%d.woff' % (i + 1))
  font.save(f)
  total += os.path.getsize(f)
  if i == 0 or (i + 1) % 50 == 0: print('  %d/%d' % (i + 1, len(sets)), file=sys.stderr)
open(os.path.join(args.out, 'charmap.txt'), 'w').write('\n'.join(' '.join('%x' % c for c in s) for s in sets))
first = os.path.getsize(os.path.join(args.out, '1.woff'))
print('%s: %d 字, %d 個子集, 1.woff %d KB, woff 合計 %d KB' % (os.path.basename(args.font), len(ordered), len(sets), first // 1024, total // 1024))
