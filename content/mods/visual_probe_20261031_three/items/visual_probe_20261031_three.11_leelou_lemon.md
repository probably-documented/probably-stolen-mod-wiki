---
item_id: 'visual_probe_20261031_three.11_leelou_lemon'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 210, 柠檬味麦丽豆, 非罐头非肉类; 品类 FOOD / TREAT, 按零食处理, 不挂 PROCESSED_FOOD, 一次一颗随吃随停'
    source: '据 ItemCatalog.cs:537-543、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 38, 是这一批里除 98 元的军用口粮外最贵的一件, 同线的热带风情只便宜 1 元; 占 2×3 格'
    source: '据 ItemCatalog.cs:537-540、ItemCatalog.cs:2058-2063'
  - type: 'use'
    text: 'Chill=false、Canned=false, 冰箱不收它, 音效按纸盒一档; 「中国风味」是包装上的说法, 定义里没有地域加成之类的影响'
    source: '据 ItemCatalog.cs:541-547、ItemDef.cs:5-41、ChillablePatch.cs:5-11'
sources:
  - source: '食物商贩换货'
    detail: '权重 8 的低档, 在替换池里和甜品袋、可颂同权: 顾客带来的原版单件 FOOD/BREVAGE 被换掉后, 按权重在这几件里抽, 所以柠檬味麦丽豆出现的频率与全息小吃相当(据 VendorSpawning.cs:401-475、NpcOrdinaryPool.cs:10-22、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Leelou Beans Chinese Lemon Flavor」刷一件; 刷出的物品直接进背包(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.12_leelou_tropical'
  - 'visual_probe_20261031_three.true_juice_lemon_pouch'
  - 'visual_probe_20261031_three.new_80'
  - 'visual_probe_20261031_three.07_holobites_grape'
notes: '价格 38, 占 2×3 格(宽 2 × 高 3), 热量 210, 非罐头非肉类, 商贩池权重 8; Chill=false. 名称与描述来自 zh.csv:49-50. 与热带风情同为 210 卡, 是名册里热量最低的一档零食; 38 元的价格却与热量相反, 属高价位小袋装(据 ItemCatalog.cs:529-549、ItemDef.cs:43-53).'
---
