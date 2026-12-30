#!/usr/bin/env python3
# 名字產生器卡片圖的插畫底圖 ( 主題頁依主題, 各國頁用該國給人的印象 ). 名字由 build-name-thumbs.ls 疊上去, 插畫本身不放字.
#
#   set -a; . ~/.ssh/ai/envs; set +a      # OPENAI_API_KEY ( 不寫進 repo )
#   python3 tool/maketext/gen-name-art.py <key ...>      # 不給 key 就全部
#
# 輸出 tool/maketext/out/name-art/<key>.png ( 1536 x 1024 原圖, 不進 git )
import base64, json, os, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
OUT = os.path.join(ROOT, 'tool/maketext/out/name-art')
MODEL = 'gpt-image-2.6-sunburst'

# 卡片下半會淡出並壓上大字, 名字標籤放在上半, 所以主體放中間偏上, 畫面不要有任何文字
STYLE = ('Warm flat storybook illustration, soft pastel palette, clean shapes, gentle texture, no outlines heavier than thin. '
         'Wide landscape composition. Keep the main subject in the upper two thirds; the bottom third is calm, simple background. '
         'Absolutely no text, letters, numbers, signs with writing, logos or watermarks anywhere.')

ART = {
  # 遊戲頁: 4 x 2 格的頭像 ( 角色選擇畫面用, build-name-thumbs.ls 切格後各配一個名字 ), 不是場景
  'gamer-avatars': ('A character sheet of 8 original cute avatar characters, arranged in a strict grid of 4 columns and 2 rows, each centered in its own equal cell. '
                    'Each is a head-and-shoulders bust of a simple, round, toy-like 3D cartoon avatar with big friendly eyes and simple features, '
                    'varied hairstyles, skin tones, accessories (headset, cap, glasses, cat-ear hoodie, beanie, bow), each on a different soft pastel solid background tile. '
                    'Clean soft lighting, glossy toy look. Original designs, not any existing game character.'),
  'username': 'A friendly smartphone surrounded by floating chat bubbles, hearts, profile avatars and sparkles, light sky blue background.',
  'chuuni': 'Dramatic anime-style dark fantasy: a hooded figure with a glowing eye and a cape, a magic circle of light, black feathers and crimson moon, deep purple night.',
  'fantasy': 'A storybook fantasy scene: an elf archer, a bearded dwarf with an axe and a small friendly dragon on a hill, a castle and misty mountains behind, soft green and gold.',
  'couple': 'A sweet young couple sitting close on a park bench under a tree with pink blossoms, sharing a scarf and a hot drink, small hearts in the air, warm pink sunset.',
  'country': 'A cheerful globe surrounded by little paper planes, a passport, a suitcase with travel stickers (no writing) and tiny landmarks from around the world.',
  'country-usa': 'An American scene: a classic red diner with a yellow taxi in front, a baseball and glove, stars-and-stripes bunting, the Statue of Liberty in the distance, blue sky.',
  'country-uk': 'A British scene: a red double-decker bus and a red telephone box on a rainy London street, Big Ben in the distance, an umbrella and a cup of tea.',
  'country-ireland': 'An Irish scene: rolling emerald green hills with stone walls and sheep, a cozy pub with a green door, shamrocks, a harp, a rainbow over the hills.',
  'country-france': 'A French scene: a Paris café terrace with the Eiffel Tower behind, a baguette and croissants on the table, a red beret, a bicycle with flowers.',
  'country-spain': 'A Spanish scene: a sunny plaza with whitewashed houses and orange trees, a flamenco dancer in a red dress, a pan of paella, a guitar.',
  'country-quebec': 'A Quebec scene: snowy Old Quebec City with a castle-like hotel on a cliff, red maple leaves, a bowl of poutine, a cozy winter coat and a sled.',
  'country-norway': 'A Norwegian scene: a deep blue fjord with steep mountains, red wooden cabins, a viking ship on the water, a patterned knitted sweater, northern lights.',
  'country-finland': 'A Finnish scene: a calm lake with a wooden sauna cabin, birch and pine forest, a reindeer, northern lights in the sky, snow on the shore.',
}


def key():
  k = os.environ.get('OPENAI_API_KEY')
  if not k: sys.exit('OPENAI_API_KEY is not set ( set -a; . ~/.ssh/ai/envs; set +a )')
  return k


def gen(k):
  t = time.time()
  style = 'Absolutely no text, letters, numbers or logos.' if k == 'gamer-avatars' else STYLE
  body = {'model': MODEL, 'prompt': ART[k] + '\n\n' + style, 'size': '1536x1024', 'n': 1, 'output_format': 'png'}
  req = urllib.request.Request('https://api.openai.com/v1/images/generations', data=json.dumps(body).encode(),
                               headers={'Authorization': 'Bearer ' + key(), 'Content-Type': 'application/json'})
  try:
    with urllib.request.urlopen(req, timeout=900) as r: ret = json.load(r)
  except urllib.error.HTTPError as e:
    return '%s: %s %s' % (k, e.code, e.read().decode()[:400])
  with open(os.path.join(OUT, k + '.png'), 'wb') as f: f.write(base64.b64decode(ret['data'][0]['b64_json']))
  return '%s: %.0fs' % (k, time.time() - t)


if __name__ == '__main__':
  os.makedirs(OUT, exist_ok=True)
  keys = sys.argv[1:] or list(ART)
  for k in keys:
    if k not in ART: sys.exit('unknown key: ' + k)
  with ThreadPoolExecutor(4) as ex:
    for r in ex.map(gen, keys): print(r)
