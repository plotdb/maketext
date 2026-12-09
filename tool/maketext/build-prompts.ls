#!/usr/bin/env lsc
# AI 文字特效提詞庫 ( /prompts/, backend/maketext/index.ls ) 的範例圖與清單
#
#   NODE_OPTIONS=--use-system-ca lsc tool/maketext/build-prompts.ls [-f] [key ...]
#
# 讀 frontend/web/src/prompts.yaml ( 格式見檔頭 ), 範例圖以本地的 imagelab ( 環境變數 IMAGELAB, 預設
# https://imagelab.mssh.loco, REST API 見其 /docs ) 生成, 存到 frontend/web/static/assets/prompts/<key>-<n>.webp.
#  - 圖已存在, 且提詞與生成設定沒變的範例不重新生成 ( 依上次的清單比對 ); -f 強制重新生成 ( 可只指定部分風格 )
#  - 清單 ( 含每張圖實際的 model / mode / steps / seed, 可重現 ) 輸出到 frontend/web/static/js/prompts/meta.json
#  - 另存小圖 <key>-<n>.sm.webp ( 寬 480, 列表 / 首頁用 ), 需要 cwebp ( brew install webp )
# imagelab 用區網的憑證, node 要 --use-system-ca 才認得 ( 不要關掉憑證檢查 )
require! <[fs path js-yaml child_process]>

web = path.resolve __dirname, '../../frontend/web'
des = path.join web, 'static/assets/prompts'
meta-dir = path.join web, 'static/js/prompts'
meta-file = path.join meta-dir, 'meta.json'
# 生成中途的紀錄 ( 只有範例 ), 中斷後重跑時已生成的不必重來. 不寫進 meta-file, 生成期間網站照常
progress-file = path.join meta-dir, '.progress.json'
IMAGELAB = process.env.IMAGELAB or 'https://imagelab.mssh.loco'

args = process.argv.slice(2).filter -> !/\.ls$/.test(it)
force = \-f in args
keys = args.filter -> it != \-f

data = js-yaml.load fs.read-file-sync(path.join web, 'src/prompts.yaml')
GEN = <[model mode steps seed width height]>

# 參數的值: 範例指定的, 否則用第一個選項
fill = (style, ex) ->
  params = {}
  for k, v of style.params => params[k] = ex[k] or v.options.0
  prompt = style.prompt.replace /\{(\w+)\}/g, (m, k) ->
    if k == \text => return ex.text
    if !(k of params) => throw new Error "#{style.key}: unknown param {#k}"
    params[k]
  {params, prompt}

validate = ->
  cats = data.categories.map (.key)
  seen = {}
  for s in data.styles =>
    if seen[s.key] => throw new Error "#{s.key}: duplicated key"
    seen[s.key] = true
    if !(s.category in cats) => throw new Error "#{s.key}: unknown category #{s.category}"
    for ex in s.examples
      for k, v of ex
        if s.params[k] and s.params[k].options.index-of(v) < 0 => throw new Error "#{s.key}: #v is not an option of #k"
  for s in data.styles
    for r in (s.related or []) => if !seen[r] => throw new Error "#{s.key}: unknown related #r"

# 小圖: 沒有或比原圖舊才重做
thumb = (file) ->
  src = path.join des, file
  sm = path.join des, file.replace(/\.webp$/, '.sm.webp')
  if fs.exists-sync(sm) and fs.stat-sync(sm).mtime-ms >= fs.stat-sync(src).mtime-ms => return
  child_process.exec-file-sync \cwebp, <[-quiet -q 78 -resize 480 0]> ++ [src, \-o, sm]

generate = (opt) ->>
  r = await fetch "#IMAGELAB/api/generate", do
    method: \POST
    headers: {'Content-Type': 'application/json'}
    body: JSON.stringify(opt <<< {format: \webp})
  ret = await r.json!
  if !(r.ok and ret.url) => throw new Error "imagelab: #{JSON.stringify(ret.detail or ret)}"
  img = await fetch "#IMAGELAB#{ret.url}"
  {ret, buf: Buffer.from(await img.array-buffer!)}

main = ->>
  validate!
  old-ex = {}
  for f in [meta-file, progress-file] when fs.exists-sync f =>
    for s in JSON.parse(fs.read-file-sync f).styles => for e in s.examples => old-ex[e.file] = e
  models = {}
  for m in (await (await fetch "#IMAGELAB/api/models").json!) => models[m.key] = m
  fs.mkdir-sync des, {recursive: true}
  fs.mkdir-sync meta-dir, {recursive: true}
  [made, kept] = [0, 0]
  styles = []
  for s in data.styles =>
    examples = []
    for ex, i in s.examples =>
      file = "#{s.key}-#{i + 1}.webp"
      {params, prompt} = fill s, ex
      m = models[model = ex.model or s.model or data.model]
      if !m => throw new Error "#{s.key}: unknown model #model"
      mode = m.modes.find(-> it.label == (ex.mode or s.mode or data.mode)) or m.modes.0
      opt = {model, prompt, mode: mode.label, steps: ex.steps or mode.steps, width: ex.width or s.width or data.width, height: ex.height or s.height or data.height}
      if ex.seed? => opt.seed = ex.seed
      o = old-ex[file]
      same = o and fs.exists-sync(path.join des, file) and o.prompt == prompt and
        [k for k in GEN when k != \seed and opt[k] != o[k]].length == 0 and (!ex.seed? or ex.seed == o.seed)
      redo = force and (!keys.length or s.key in keys)
      if same and !redo =>
        thumb file
        examples.push o
        kept++
        continue
      console.log "[build-prompts] #file ( #model ) ..."
      {ret, buf} = await generate opt
      fs.write-file-sync path.join(des, file), buf
      thumb file
      examples.push old-ex[file] = {file, text: ex.text, params, prompt} <<< opt <<< {seed: ret.seed, model-name: m.label}
      made++
      fs.write-file-sync progress-file, JSON.stringify({styles: [{examples: [v for k, v of old-ex]}]})
    styles.push s{key, name, category, desc, prompt, params} <<< {tags: s.tags or [], related: s.related or [], examples}
  fs.write-file-sync meta-file, JSON.stringify({categories: data.categories, styles})
  if fs.exists-sync progress-file => fs.unlink-sync progress-file
  console.log "[build-prompts] #{styles.length} styles, #made generated, #kept kept -> #{path.relative process.cwd!, meta-file}"

main!catch (e) -> console.error "[build-prompts] failed:", e; process.exit 1
