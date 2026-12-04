# 參數 ( effect.yaml 的 edit ) 變化時更新 svg. n: 新的參數值, o: 舊的參數值, node: 效果的 svg 容器
module.exports = do
  watch: (n, o, node) ->
    set = (sel, c) -> t = node.querySelector(sel); t.setAttribute \fill, c; if sel != \text.face => t.setAttribute \stroke, c
    if n.fill? => set \text.face, n.fill
    if n.ring? => set \text.ring, n.ring
    if n.outer? =>
      set \text.outer, n.outer
      node.querySelector(\text.face).setAttribute \stroke, n.outer
