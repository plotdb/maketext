# 參數 ( effect.yaml 的 edit ) 變化時更新 svg. n: 新的參數值, o: 舊的參數值, node: 效果的 svg 容器
module.exports = do
  watch: (n, o, node) ->
    if n.top? => node.querySelector(\stop.top).setAttribute \stop-color, n.top
    if n.bottom? => node.querySelector(\stop.bottom).setAttribute \stop-color, n.bottom
    if n.base? => for t in node.querySelectorAll('text.base, text.rim') => t.setAttribute \fill, n.base; t.setAttribute \stroke, n.base
