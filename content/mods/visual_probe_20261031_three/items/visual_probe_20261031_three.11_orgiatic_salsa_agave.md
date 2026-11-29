---
item_id: 'visual_probe_20261031_three.11_orgiatic_salsa_agave'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 550, 龙舌兰甜香加莎莎酱风味的营养糊, 非罐头非肉类; 品类 FOOD / PROCESSED_FOOD / TREAT, 拧开吸嘴直接吸食'
    source: '据 ItemCatalog.cs:241-247、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 26, 占 3×2 格; 比同门的五味全营养糊贵 1 元, 两者格位、热量、权重都相同'
    source: '据 ItemCatalog.cs:241-244、ItemCatalog.cs:2058-2063'
  - type: 'use'
    text: '软包装音效走 InitCartonBox; Chill=false, 不进冰箱也不影响冷藏判定; 描述里说「在空间站上」, 但定义里没有地点或场景限定'
    source: '据 ItemCatalog.cs:246-252、ItemCatalog.cs:2095-2098、ChillablePatch.cs:5-11'
sources:
  - source: '食物商贩换货'
    detail: '权重 10 的中高档: 替换发生时先按 SpawnWeight 抽件, 抽中后把顾客带来的原版食物整个换成这袋营养糊并沿用其数量; 若替换物放不上桌会销毁并重放原版报价, 顾客的购买不会因此丢失(据 VendorSpawning.cs:401-475、VendorSpawning.cs:501-560、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Orgiatic Agave Salsa Nutrient Paste」刷一件; 这件未退役, 所以有调试入口(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.10_orgiatic_omniflave'
  - 'visual_probe_20261031_three.12_orgiatic_vinegar_chili'
  - 'visual_probe_20261031_three.new_45'
  - 'visual_probe_20261031_three.04_soy_paste'
notes: '价格 26, 占 3×2 格(宽 3 × 高 2), 热量 550, 非罐头非肉类, 商贩池权重 10; Chill=false. 名称与描述来自 zh.csv:21-22. 同门三件营养糊里, 醋辣椒那件在 ItemCatalog.cs:257 已标退役(权重为 0, 不会上架), 五味与龙舌兰莎莎仍在售(据 ItemCatalog.cs:233-253、ItemDef.cs:43-53).'
---
