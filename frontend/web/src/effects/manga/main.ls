# 參數 ( effect.yaml 的 edit ) 變化時更新 svg. n: 新的參數值, o: 舊的參數值, node: 效果的 svg 容器
module.exports = do
  watch: (n, o, node) ->
    if n.fill? => node.querySelector(\text).setAttribute \fill, n.fill
    if n.lines? =>
      node.querySelector(\path.rays).setAttribute \fill, n.lines
      node.querySelector(\text).setAttribute \stroke, n.lines
      node.querySelectorAll(\feFlood).1.setAttribute \flood-color, n.lines
