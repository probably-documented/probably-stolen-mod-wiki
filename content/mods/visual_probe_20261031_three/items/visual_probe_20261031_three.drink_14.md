---
item_id: 'visual_probe_20261031_three.drink_14'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '直接饮用：热量 40；AudioKind 为 2，开启与放下都按铝罐音效处理.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1721, 1731, 2087-2090'
  - type: 'use'
    text: '可以冷藏：Chill 为真.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1727 + ProbableFoodPack/ChillablePatch.cs:7-10'
  - type: 'limit'
    text: '不在顾玉京的饮品名单里，她到访时不会把这一件摆上柜台.'
    source: '据 ProbableFoodPack/NpcStock.cs:18'
sources:
  - source: '普通食品商人的库存替换'
    detail: '原生 FOOD/BREVAGE 报盘被替换时按生成权重 9 参与抽取，是饮品里权重最高的一档.(据 ProbableFoodPack/VendorSpawning.cs:422-479 + ProbableFoodPack/ItemDef.cs:43-53)'
  - source: '顾玉京（未收录）'
    detail: '饮冰室的饮品池只列了 drink_04、drink_07、drink_12、drink_13 等，drink_14 不在此列.(据 ProbableFoodPack/NpcStock.cs:18)'
related:
  - 'visual_probe_20261031_three.drink_13'
  - 'visual_probe_20261031_three.drink_10'
  - 'visual_probe_20261031_three.drink_ext_18'
notes: '价 25；占 1x2 格；可冷藏，热量 40；生成权重 9.(据 ProbableFoodPack/ItemCatalog.cs:1720-1723, 1729)'
---
