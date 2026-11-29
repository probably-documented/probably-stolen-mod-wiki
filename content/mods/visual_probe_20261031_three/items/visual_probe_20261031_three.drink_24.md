---
item_id: 'visual_probe_20261031_three.drink_24'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当深色烈酒喝：酒精等级 4，与波本、单麦威士忌同档.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1814, 2064-2066'
  - type: 'limit'
    text: '在顾玉京的酒类池内；酒类每趟只上 3 件，它要和波本、威士忌分名额.'
    source: '据 ProbableFoodPack/NpcStock.cs:20, 59'
  - type: 'use'
    text: '可以冷藏：Chill 为真；2x3 的礼盒式瓶身需要两格宽.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1806-1807, 1811 + ProbableFoodPack/ChillablePatch.cs:7-10'
sources:
  - source: '饮冰室（顾玉京）'
    detail: '她从酒类池抽中后摆上柜台；买入修正 -9，送过桂花糕后 -18.(据 ProbableFoodPack/NpcStock.cs:20 + ProbableFoodPack/NpcRuntime.cs:769 + ProbableFoodPack/NpcCakeState.cs:71-77)'
  - source: '普通食品商人的库存替换'
    detail: '作为原生食品报盘的替换品出现时按生成权重 8 抽取，酒精项再乘 1.18.(据 ProbableFoodPack/VendorSpawning.cs:422-479 + ProbableFoodPack/ItemDef.cs:47-50)'
related:
  - 'visual_probe_20261031_three.drink_23'
  - 'visual_probe_20261031_three.drink_ext_08'
  - 'visual_probe_20261031_three.drink_17'
notes: '价 138；占 2x3 格；可冷藏；生成权重 8，酒精项乘 1.18.(据 ProbableFoodPack/ItemCatalog.cs:1804-1807, 1813 + ProbableFoodPack/ItemDef.cs:43-53)'
---
