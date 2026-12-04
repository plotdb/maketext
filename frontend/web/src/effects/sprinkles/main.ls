# 參數 ( effect.yaml 的 edit ) 變化時更新 svg. n: 新的參數值, o: 舊的參數值, node: 效果的 svg 容器
module.exports = do
  watch: (n, o, node) ->
    if n.icing? => t = node.querySelector(\text.icing); t.setAttribute \fill, n.icing; t.setAttribute \stroke, n.icing
    if n.dough? => t = node.querySelector(\text.dough); t.setAttribute \fill, n.dough; t.setAttribute \stroke, n.dough
