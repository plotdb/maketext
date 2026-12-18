#!/usr/bin/env python3
# 海報編輯器 ( /poster/ ) 的 AI 插圖: 一次生一張拼貼大圖 ( 4 欄 x 2 列, 8 個物件 ), 切成單張, 去背, 再請 LLM 看圖重寫成 SVG.
# 做法參考 ld3 icongen ( loadingio/icongen tool/illust.ls ): 一張畫多幅省錢且風格一致, 第二張起以第一張當參考圖;
# SVG 不用 potrace 類的描圖, 由模型重寫成依物件分組的平塗 SVG, 轉回點陣圖跟原圖比對 ( IoU ) 後讓模型再修一輪.
#
#   set -a; . ~/.ssh/ai/envs; set +a      # OPENAI_API_KEY ( 測試用的 key, 不寫進 repo )
#   python3 tool/maketext/gen-poster-art.py sheet <sheet>      # 生拼貼大圖 ( SHEETS 的 key )
#   python3 tool/maketext/gen-poster-art.py cut <sheet>        # 切成單張並去背
#   python3 tool/maketext/gen-poster-art.py vector <sheet> [item ...]   # 轉 SVG
#   python3 tool/maketext/gen-poster-art.py bg <bg ...>        # 背景 ( 整張, 不切不轉 SVG )
#   python3 tool/maketext/gen-poster-art.py index              # 重寫清單 index.json
#
# 中間檔在 tool/maketext/out/poster-art/ ( 不進 git ). 成品在 frontend/web/static/assets/poster/art/:
#  <key>.png ( 透明背景, 裁到內容 ), <key>.svg, index.json ( 名稱 / 標籤 / 尺寸, 給 src/ls/poster/index.ls ); 背景在 bg/<key>.webp
# 依賴: Pillow, numpy, rsvg-convert ( brew install librsvg ), cwebp
import base64, io, json, os, re, subprocess, sys, time, urllib.request, uuid
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
OUT = os.path.join(ROOT, 'tool/maketext/out/poster-art')
DES = os.path.join(ROOT, 'frontend/web/static/assets/poster/art')
IMAGE_MODEL = 'gpt-image-2.6-sunburst'
VECTOR_MODEL = 'gpt-6.2-sol'
SHEET_SIZE = (2304, 1536)
COLS, ROWS = 4, 2

STYLE = ('溫暖的繪本風平面插畫, 深咖啡 #3b2a20 細輪廓線, 配色: 聖誕紅 #c8102e、墨綠 #1f5f3f、金黃 #f2b632、'
         '奶油白 #fff6e5、霧藍 #8fb3c9、木頭棕 #8b5a3c, 色塊平塗, 頂多一層平塗暗色塊當陰影')

# 每張大圖 8 個物件, 依序填入 4 x 2 的格子 ( 左上到右下 ). zh: 給生圖的描述, name / tags: 素材庫顯示與搜尋
SHEETS = {
  'xmas-1': [
    ('christmas-tree', '裝飾好的聖誕樹, 頂端金色星星, 掛紅色與金色彩球和燈串, 樹下一點雪', 'christmas tree', ['christmas', 'tree', 'ornaments', 'star', 'holiday']),
    ('gift-pile', '三個疊在一起大小不同的禮物盒, 綁著緞帶蝴蝶結', 'gift boxes', ['christmas', 'gift', 'present', 'box', 'bow', 'birthday']),
    ('snowman', '戴紅色毛帽與條紋圍巾的雪人, 樹枝手臂, 紅蘿蔔鼻子', 'snowman', ['christmas', 'winter', 'snow', 'snowman']),
    ('gingerbread', '糖霜裝飾的薑餅人, 鈕扣是紅色糖果', 'gingerbread man', ['christmas', 'cookie', 'gingerbread', 'sweet']),
    ('stockings', '兩隻掛在一起的聖誕襪, 毛絨白邊, 一紅一綠', 'christmas stockings', ['christmas', 'stocking', 'sock', 'fireplace']),
    ('bells', '兩個金色鈴鐺, 繫著紅色蝴蝶結與冬青葉', 'jingle bells', ['christmas', 'bell', 'bow', 'holly']),
    ('wreath', '松枝花圈, 掛紅色蝴蝶結與紅色漿果和松果', 'christmas wreath', ['christmas', 'wreath', 'door', 'holly', 'pine']),
    ('reindeer', '站著的可愛麋鹿, 紅鼻子, 脖子上掛一個小鈴鐺', 'reindeer', ['christmas', 'reindeer', 'deer', 'animal', 'rudolph']),
  ],
  'xmas-2': [
    ('santa', '揹著禮物袋揮手微笑的聖誕老人, 全身', 'santa claus', ['christmas', 'santa', 'gift', 'holiday']),
    ('sleigh', '裝滿禮物的紅色雪橇, 金色滑板', 'santa sleigh', ['christmas', 'sleigh', 'gift', 'santa']),
    ('candy-canes', '兩根交叉的紅白拐杖糖, 綁綠色蝴蝶結', 'candy canes', ['christmas', 'candy', 'candy cane', 'sweet']),
    ('ornaments', '三顆不同花紋的聖誕彩球吊飾, 紅、綠、金', 'christmas ornaments', ['christmas', 'ornament', 'bauble', 'decoration']),
    ('candles', '三根高低不同的蠟燭點著火, 底部圍著冬青葉與紅果', 'candles', ['christmas', 'candle', 'holly', 'light']),
    ('hot-cocoa', '一杯熱可可, 上面有棉花糖, 冒著熱氣, 杯子上有雪花圖案', 'hot cocoa', ['christmas', 'winter', 'cocoa', 'drink', 'mug', 'cozy']),
    ('pinecones', '兩顆松果與松枝', 'pinecones', ['christmas', 'winter', 'pinecone', 'pine', 'nature']),
    ('holly', '一束冬青葉與紅色漿果, 綁紅色蝴蝶結', 'holly', ['christmas', 'holly', 'berries', 'bow', 'decoration']),
  ],
}

# 背景: 整張場景, 中間或上半部留給文字. 直式 1024 x 1536
BGS = {
  'snowy-village': ('夜晚的雪地小鎮: 畫面下方三分之一是積雪的小房子 ( 窗戶亮著暖黃燈光 ) 與松樹, 上方三分之二是深藍色夜空與飄落的雪花和幾顆星星, 夜空中央大片留白 ( 只有零星雪花 ) 給文字',
                    'snowy village night', ['christmas', 'winter', 'night', 'village', 'snow']),
  'fireplace': ('溫暖的客廳: 畫面下半部是壁爐 ( 火在燒, 壁爐上掛兩隻聖誕襪 ), 左邊一棵聖誕樹, 右邊一堆禮物, 地上有地毯; 上半部是乾淨的米色牆面, 大片留白給文字',
                'cozy fireplace', ['christmas', 'fireplace', 'living room', 'cozy', 'gift']),
  'winter-forest': ('白天的雪地松林: 畫面下方是起伏的雪地與幾棵積雪的松樹, 左右兩側有較高的松樹框住畫面, 上方是淺藍色天空與幾片飄雪, 天空中央大片留白給文字',
                    'winter forest', ['christmas', 'winter', 'forest', 'snow', 'pine']),
}

NEG = '無漸層 無陰影 無發光 無材質 無3D 無文字 無數字 無標誌 無過細碎片'


def key():
  k = os.environ.get('OPENAI_API_KEY')
  if not k: sys.exit('OPENAI_API_KEY is not set ( set -a; . ~/.ssh/ai/envs; set +a )')
  return k


def api(path, body=None, files=None, timeout=900):
  url = 'https://api.openai.com/v1/' + path
  headers = {'Authorization': 'Bearer ' + key()}
  if files is not None:
    # multipart ( images/edits ): body 的欄位 + 圖檔
    b = uuid.uuid4().hex
    parts = []
    for k, v in body.items():
      parts.append(('--%s\r\nContent-Disposition: form-data; name="%s"\r\n\r\n%s\r\n' % (b, k, v)).encode())
    for name, (fn, data) in files:
      parts.append(('--%s\r\nContent-Disposition: form-data; name="%s"; filename="%s"\r\nContent-Type: image/png\r\n\r\n' % (b, name, fn)).encode() + data + b'\r\n')
    parts.append(('--%s--\r\n' % b).encode())
    data = b''.join(parts)
    headers['Content-Type'] = 'multipart/form-data; boundary=' + b
  else:
    data = json.dumps(body).encode()
    headers['Content-Type'] = 'application/json'
  req = urllib.request.Request(url, data=data, headers=headers)
  try:
    with urllib.request.urlopen(req, timeout=timeout) as r: return json.load(r)
  except urllib.error.HTTPError as e:
    sys.exit('%s %s: %s' % (path, e.code, e.read().decode()[:800]))


def png_bytes(img):
  b = io.BytesIO(); img.save(b, 'PNG'); return b.getvalue()


# 2.6 回傳 RGBA, 透明處底下是模糊色塊, 一律先鋪白
def flatten_white(img):
  img = img.convert('RGBA')
  bg = Image.new('RGBA', img.size, (255, 255, 255, 255))
  return Image.alpha_composite(bg, img).convert('RGB')


def layout_png():
  # 版面配置圖: 灰框標出每格的位置
  W, H = SHEET_SIZE
  img = Image.new('RGB', (W, H), 'white')
  from PIL import ImageDraw
  d = ImageDraw.Draw(img)
  cw, ch = W // COLS, H // ROWS
  for r in range(ROWS):
    for c in range(COLS):
      d.rectangle([c * cw + 24, r * ch + 24, (c + 1) * cw - 24, (r + 1) * ch - 24], outline=(170, 170, 170), width=6)
      d.text((c * cw + 40, r * ch + 40), 'ABCDEFGH'[r * COLS + c], fill=(150, 150, 150))
  return img


def cmd_sheet(name):
  items = SHEETS[name]
  os.makedirs(OUT, exist_ok=True)
  ref = os.path.join(OUT, 'xmas-1.png')
  use_ref = name != 'xmas-1' and os.path.exists(ref)
  lines = ['生成一張插畫拼貼: 畫布分成 %d 欄 x %d 列的格子, 共 %d 個獨立的物件插畫, 每個物件在自己的格子裡, 位置依照%s附圖 ( 版面配置圖 ).'
           % (COLS, ROWS, len(items), '第二張' if use_ref else ''),
           '版面配置圖裡的灰色框與字母只用來標示每格的位置與範圍, 成品不要畫出任何框線、字母或灰色色塊.']
  if use_ref:
    lines.append('第一張附圖是同一系列素材的另一張拼貼, 風格、描邊、配色、造型比例都要完全一致 ( 內容不同 ): ' + STYLE)
  else:
    lines.append('風格: ' + STYLE + '\n全部風格一致, 看起來是同一套聖誕節素材.')
  lines += ['陰影與質感從簡: 不畫陰影, 頂多一層平塗暗色塊; 不要紙張質感、筆觸或細碎高光.',
            '每個物件是去背的單一主題插畫, 不畫背景方框、地面或底色; 置中在自己的格子裡並盡量填滿格子 ( 留一點邊 ), 不要超出, 物件之間留白、互不相連.',
            '背景為純白色 #ffffff, 物件之外不要有任何東西.', NEG]
  for i, it in enumerate(items):
    lines.append('%s. %s' % ('ABCDEFGH'[i], it[1]))
  prompt = '\n'.join(lines)
  files = []
  if use_ref: files.append(('image[]', ('ref.png', open(ref, 'rb').read())))
  files.append(('image[]', ('layout.png', png_bytes(layout_png()))))
  t = time.time()
  ret = api('images/edits', {'model': IMAGE_MODEL, 'prompt': prompt, 'size': '%dx%d' % SHEET_SIZE, 'n': 1, 'output_format': 'png'}, files)
  img = flatten_white(Image.open(io.BytesIO(base64.b64decode(ret['data'][0]['b64_json']))))
  img.save(os.path.join(OUT, name + '.png'))
  open(os.path.join(OUT, name + '.prompt.txt'), 'w').write(prompt)
  print('%s: %dx%d, %.0fs, usage %s' % (name, img.size[0], img.size[1], time.time() - t, ret.get('usage')))


# 從邊緣灌水找背景 ( 接近白色且與邊緣相連 ), 其餘是物件. 物件內部的白色 ( 雪人 ) 被輪廓線圍住, 不會被當成背景
def object_mask(rgb):
  from scipy import ndimage
  a = np.asarray(rgb).astype(int)
  white = (a.min(axis=2) > 235)
  lab, n = ndimage.label(white)
  edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
  # 被物件圍住的洞 ( 花圈中間, 吊帶之間 ): 純白 ( 背景是 255, 物件的白色是奶油白 ) 且夠大的也算背景
  pure = (a.min(axis=2) > 248)
  for i, sl in enumerate(ndimage.find_objects(lab)):
    if i + 1 in edge: continue
    m = lab[sl] == i + 1
    if m.sum() > 1500 and pure[sl][m].mean() > 0.97: edge.add(i + 1)
  return ~np.isin(lab, list(edge))


def components(mask):
  # 連通區塊 ( 4 鄰 ), 回傳 [(面積, y0, x0, y1, x1, cy, cx)]
  from scipy import ndimage
  lab, n = ndimage.label(mask)
  out = []
  for i, sl in enumerate(ndimage.find_objects(lab)):
    ys, xs = np.nonzero(lab[sl] == i + 1)
    out.append((len(ys), sl[0].start, sl[1].start, sl[0].stop, sl[1].stop, ys.mean() + sl[0].start, xs.mean() + sl[1].start, i + 1))
  return lab, out


def cmd_cut(name):
  items = SHEETS[name]
  img = Image.open(os.path.join(OUT, name + '.png')).convert('RGB')
  W, H = img.size
  mask = object_mask(img)
  lab, comps = components(mask)
  cw, ch = W / COLS, H / ROWS
  os.makedirs(os.path.join(OUT, 'cells'), exist_ok=True)
  for i, it in enumerate(items):
    r, c = divmod(i, COLS)
    # 中心點落在這格的區塊都算這格的 ( 模型不一定對齊格子 ); 太小的碎點不要
    mine = [p for p in comps if p[0] > 30 and int(p[6] // cw) == c and int(p[5] // ch) == r]
    if not mine: print('  %s: empty' % it[0]); continue
    y0 = min(p[1] for p in mine); x0 = min(p[2] for p in mine)
    y1 = max(p[3] for p in mine); x1 = max(p[4] for p in mine)
    ids = [p[7] for p in mine]
    m = np.isin(lab[y0:y1, x0:x1], ids)
    # 邊緣稍微柔化
    alpha = Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(0.6))
    crop = img.crop((x0, y0, x1, y1)).convert('RGBA')
    crop.putalpha(alpha)
    pad = 8
    out = Image.new('RGBA', (crop.width + pad * 2, crop.height + pad * 2), (0, 0, 0, 0))
    out.paste(crop, (pad, pad))
    out.save(os.path.join(OUT, 'cells', it[0] + '.png'))
    print('  %-16s %dx%d ( %d parts )' % (it[0], out.width, out.height, len(mine)))


SVG_SYSTEM = '''You redraw raster illustrations as clean, hand-authored SVG.
Rules for the SVG:
- Root: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 W H" width="W" height="H">. Transparent background.
- Flat vector style: solid fills only. No gradients, filters, masks, images, text, CSS, scripts, <defs> or <use>.
- Semantic structure, grouped by object (not by element type): each distinct object is its own <g id="kebab-case-object-name"> holding everything that belongs to it (body, shading, highlights, outline, attached parts). Nest a group inside an object only for a sub-part that moves on its own.
- Paint in layers, back to front. Solid parts are complete base shapes with details on top; no holes to fake background.
- Prefer primitives and short paths; round coordinates to at most 1 decimal.
- Color budget: at most 12 distinct colors, aim for 8-10. Merge near-identical shades.
- Match the reference closely: silhouette, proportions, placement within the canvas and part count. Keep the small details.
Reply with the SVG only, in one ```svg code block.'''


def main_colors(img, n=8):
  a = np.asarray(img.convert('RGBA').resize((160, max(1, int(160 * img.height / img.width)))))
  px = a[a[:, :, 3] > 200][:, :3] // 16 * 16 + 8
  if not len(px): return []
  vals, cnt = np.unique(px, axis=0, return_counts=True)
  return ['#%02x%02x%02x' % tuple(v) for v in vals[np.argsort(-cnt)][:n]]


def data_url(img):
  return 'data:image/png;base64,' + base64.b64encode(png_bytes(img)).decode()


def render_svg(svg, w, h):
  p = subprocess.run(['rsvg-convert', '-w', str(w), '-h', str(h), '-f', 'png'], input=svg.encode(), capture_output=True)
  if p.returncode: return None
  return Image.open(io.BytesIO(p.stdout)).convert('RGBA')


def iou(a, b):
  ma = np.asarray(a.resize((128, 128)))[:, :, 3] > 128
  mb = np.asarray(b.resize((128, 128)))[:, :, 3] > 128
  u = (ma | mb).sum()
  return (ma & mb).sum() / u if u else 0


def extract_svg(text):
  m = re.search(r'<svg[\s\S]*</svg>', text or '')
  return m.group(0) if m else None


def vectorize(item, rounds=2):
  ref = Image.open(os.path.join(OUT, 'cells', item[0] + '.png'))
  # 長邊縮到 512 再給模型, 座標也以這個尺寸寫
  k = 512 / max(ref.size)
  ref = ref.resize((round(ref.width * k), round(ref.height * k)), Image.LANCZOS)
  W, H = ref.size
  white = Image.alpha_composite(Image.new('RGBA', ref.size, 'white'), ref)
  msgs = [{'role': 'system', 'content': SVG_SYSTEM},
          {'role': 'user', 'content': [
            {'type': 'text', 'text': 'Redraw this illustration (%s) as SVG following the rules.\nCanvas %dx%d. Keep outline stroke-width about 3 (dark brown #3b2a20 outlines), consistent across the set.\nMain colors measured from the reference: %s\nSet style: warm picture-book flat illustration, thin dark brown outlines, flat fills.'
             % (item[2], W, H, ' '.join(main_colors(ref)))},
            {'type': 'image_url', 'image_url': {'url': data_url(white)}}]}]
  best = None
  for r in range(rounds):
    t = time.time()
    ret = api('chat/completions', {'model': VECTOR_MODEL, 'messages': msgs, 'reasoning_effort': 'medium', 'max_completion_tokens': 64000})
    text = ret['choices'][0]['message']['content']
    svg = extract_svg(text)
    out = svg and render_svg(svg, W, H)
    score = iou(ref, out) if out else 0
    print('  %-16s round %d: iou %.3f, %d bytes, %.0fs' % (item[0], r + 1, score, len(svg or ''), time.time() - t))
    if svg and (not best or score > best[0]): best = (score, svg)
    if not out or r == rounds - 1: break
    # 下一輪: 上原圖, 下渲染圖
    both = Image.new('RGBA', (W, H * 2), 'white')
    both.paste(white, (0, 0))
    both.alpha_composite(Image.alpha_composite(Image.new('RGBA', out.size, 'white'), out), (0, H))
    ncolor = len(set(re.findall(r'#[0-9a-fA-F]{3,6}\b', svg)))
    msgs += [{'role': 'assistant', 'content': text},
             {'role': 'user', 'content': [
               {'type': 'text', 'text': 'Top: the reference. Bottom: your SVG rendered at the same size.\nYour SVG uses %d distinct colors (budget 12).\nList the most important differences (shape, proportion, position, missing or extra parts), then reply with the complete revised SVG.' % ncolor},
               {'type': 'image_url', 'image_url': {'url': data_url(both)}}]}]
  if best:
    open(os.path.join(OUT, 'cells', item[0] + '.svg'), 'w').write(best[1])
  return best


def cmd_vector(name, only):
  items = [it for it in SHEETS[name] if not only or it[0] in only]
  with ThreadPoolExecutor(4) as ex:
    list(ex.map(vectorize, items))


def cmd_bg(keys):
  ref = os.path.join(OUT, 'xmas-1.png')
  os.makedirs(os.path.join(DES, 'bg'), exist_ok=True)
  for k in keys:
    zh = BGS[k][0]
    prompt = ('一張直式海報的背景插畫, 整張畫滿 ( 不是白底 ): ' + zh + '\n附圖是同一系列的素材, 風格、描邊、配色、造型比例都要完全一致: ' + STYLE +
              '\n不畫陰影, 頂多一層平塗暗色塊; 不要紙張質感、筆觸或細碎高光. 留白的區域保持乾淨平塗, 不要放物件. ' + NEG)
    ret = api('images/edits', {'model': IMAGE_MODEL, 'prompt': prompt, 'size': '1024x1536', 'n': 1, 'output_format': 'png'},
              [('image[]', ('ref.png', open(ref, 'rb').read()))])
    img = flatten_white(Image.open(io.BytesIO(base64.b64decode(ret['data'][0]['b64_json']))))
    raw = os.path.join(OUT, 'bg-' + k + '.png')
    img.save(raw)
    subprocess.run(['cwebp', '-quiet', '-q', '84', raw, '-o', os.path.join(DES, 'bg', k + '.webp')], check=True)
    print('bg %s: %dx%d' % (k, img.size[0], img.size[1]))


# 成品與清單: 有 svg 的物件才收; png 縮到長邊 768
def cmd_index():
  os.makedirs(DES, exist_ok=True)
  art = []
  for sheet, items in SHEETS.items():
    for k, zh, name, tags in items:
      png = os.path.join(OUT, 'cells', k + '.png')
      svg = os.path.join(OUT, 'cells', k + '.svg')
      if not os.path.exists(png): continue
      img = Image.open(png)
      s = min(1, 768 / max(img.size))
      img.resize((round(img.width * s), round(img.height * s)), Image.LANCZOS).save(os.path.join(DES, k + '.png'), optimize=True)
      has_svg = os.path.exists(svg)
      if has_svg: open(os.path.join(DES, k + '.svg'), 'w').write(open(svg).read())
      art.append({'key': k, 'name': name, 'tags': tags, 'w': img.width, 'h': img.height, 'svg': has_svg, 'set': sheet})
  bgs = [{'key': k, 'name': v[1], 'tags': v[2], 'w': 1024, 'h': 1536} for k, v in BGS.items() if os.path.exists(os.path.join(DES, 'bg', k + '.webp'))]
  json.dump({'art': art, 'bg': bgs}, open(os.path.join(DES, 'index.json'), 'w'), ensure_ascii=False, indent=1)
  print('index: %d art, %d bg' % (len(art), len(bgs)))


if __name__ == '__main__':
  cmd, args = sys.argv[1], sys.argv[2:]
  if cmd == 'sheet': [cmd_sheet(a) for a in args]
  elif cmd == 'cut': [cmd_cut(a) for a in args]
  elif cmd == 'vector': cmd_vector(args[0], args[1:])
  elif cmd == 'bg': cmd_bg(args)
  elif cmd == 'index': cmd_index()
