---
item_id: 'visual_probe_20261031_three.drink_27'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当重口调酒喝：酒精等级 3，波本打底再混浓缩咖啡与苦橙.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1877, 2064-2066'
  - type: 'limit'
    text: '顾玉京酒池里的最高价调酒之一，仍受每趟 3 件酒的上限约束.'
    source: '据 ProbableFoodPack/NpcStock.cs:20, 59'
  - type: 'use'
    text: '可以冷藏：Chill 为真；瓶背的空白标签只是描述，格子仍是 1x3.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1869-1870, 1874 + ProbableFoodPack/ChillablePatch.cs:7-10'
sources:
  - source: '饮冰室（顾玉京）'
    detail: '她到访时从酒类池抽中后摆上柜台；买入修正 -9，赠出桂花糕后 -18.(据 ProbableFoodPack/NpcStock.cs:20 + ProbableFoodPack/NpcRuntime.cs:769 + ProbableFoodPack/NpcCakeState.cs:71-77)'
  - source: '普通食品商人的库存替换'
    detail: '作为食品报盘替换品出现时按生成权重 3 抽取，酒精项乘 1.18.(据 ProbableFoodPack/VendorSpawning.cs:422-479 + ProbableFoodPack/ItemDef.cs:47-50)'
related:
  - 'visual_probe_20261031_three.drink_26'
  - 'visual_probe_20261031_three.drink_29'
  - 'visual_probe_20261031_three.drink_25'
notes: '价 188；占 1x3 格；可冷藏；生成权重 3，酒精项乘 1.18.(据 ProbableFoodPack/ItemCatalog.cs:1867-1870, 1876 + ProbableFoodPack/ItemDef.cs:43-53)'
---
