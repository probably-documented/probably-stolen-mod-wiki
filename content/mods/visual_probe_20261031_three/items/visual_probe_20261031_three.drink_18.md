---
item_id: 'visual_probe_20261031_three.drink_18'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当烈酒喝：酒精等级 4，与波本、朗姆同属最高的一档.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1772, 2064-2066'
  - type: 'limit'
    text: '顾玉京酒池里的单麦款，与另外几支烈酒抢每趟 3 件酒的名额.'
    source: '据 ProbableFoodPack/NpcStock.cs:20, 59'
  - type: 'use'
    text: '可以冷藏：Chill 为真；1x3 的瓶身在冷柜里占一格宽.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1764-1765, 1769 + ProbableFoodPack/ChillablePatch.cs:7-10'
sources:
  - source: '饮冰室（顾玉京）'
    detail: '她到访时从酒类池抽选摆柜；买入修正 -9，赠礼后 -18.(据 ProbableFoodPack/NpcStock.cs:20 + ProbableFoodPack/NpcRuntime.cs:769 + ProbableFoodPack/NpcCakeState.cs:71-77)'
  - source: '普通食品商人的库存替换'
    detail: '替换原生食品报盘时按生成权重 5 抽取，酒精加成后为 5.9.(据 ProbableFoodPack/VendorSpawning.cs:422-479 + ProbableFoodPack/ItemDef.cs:43-53)'
related:
  - 'visual_probe_20261031_three.drink_17'
  - 'visual_probe_20261031_three.drink_ext_11'
  - 'visual_probe_20261031_three.drink_23'
notes: '价 188；占 1x3 格；可冷藏；生成权重 5，酒精项乘 1.18 得 5.9.(据 ProbableFoodPack/ItemCatalog.cs:1762-1765, 1771 + ProbableFoodPack/ItemDef.cs:49)'
---
