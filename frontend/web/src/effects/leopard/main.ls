# 參數 ( effect.yaml 的 edit ) 變化時更新 svg. n: 新的參數值, o: 舊的參數值, node: 效果的 svg 容器
module.exports = do
  watch: (n, o, node) ->
    if n.base? => node.querySelector(\rect.base).setAttribute \fill, n.base
    if n.spot? =>
      node.querySelector(\g.spot).setAttribute \stroke, n.spot
      node.querySelector(\g.spot-dot).setAttribute \fill, n.spot
      node.querySelector(\text).setAttribute \stroke, n.spot
