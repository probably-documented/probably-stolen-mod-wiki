---
item_id: 'visual_probe_20261031_three.10_orgiatic_omniflave'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 550, 五味复合营养糊, 非罐头非肉类; 品类 FOOD / PROCESSED_FOOD / TREAT, 撕开吸嘴直接吸食, 按原版食物初始化'
    source: '据 ItemCatalog.cs:220-226、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 25, 占 3×2 格; 比同门的龙舌兰莎莎风味便宜 1 元, 顾客带原版 FOOD 报价上门时按原版流程结算'
    source: '据 ItemCatalog.cs:220-223、ItemCatalog.cs:2058-2063'
  - type: 'use'
    text: '软包装 AudioKind=0, 音效走 InitCartonBox; Chill=false, 冰箱不会额外收它, 与全息小吃那三件带冷藏标记的甜品不同'
    source: '据 ItemCatalog.cs:225-231、ItemCatalog.cs:2095-2098、ChillablePatch.cs:5-11'
sources:
  - source: '食物商贩换货'
    detail: '这件权重 10: 拾荒者食物摊、小偷食物摊、拾荒者杂货摊接到原版 FOOD/BREVAGE 报价时, 先按件数配平决定换不换, 再按权重抽一件; 抽中后把原物品整个换成营养糊, 数量沿用原报价(据 VendorSpawning.cs:76-99、VendorSpawning.cs:401-475、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Orgiatic Omniflave Nutrient Paste」刷一件; 只有未退役定义会注册这个入口(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.11_orgiatic_salsa_agave'
  - 'visual_probe_20261031_three.12_orgiatic_vinegar_chili'
  - 'visual_probe_20261031_three.new_45'
  - 'visual_probe_20261031_three.04_soy_paste'
notes: '价格 25, 占 3×2 格(宽 3 × 高 2), 热量 550, 非罐头非肉类, 商贩池权重 10; Chill=false. 「有」机食品这条线的一件: 同门还有草莓芝士蛋糕、香草焦糖两袋甜品糊, 以及同批的龙舌兰莎莎营养糊; 醋辣椒那件在定义里标了退役(据 ItemCatalog.cs:212-232、ItemCatalog.cs:235-257、ItemDef.cs:43-53).'
---
