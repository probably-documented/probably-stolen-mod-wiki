---
item_id: 'visual_probe_20261031_three.drink_25'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当低度调酒喝：酒精等级 2，三支瓶装鸡尾酒里最低的一档.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1835, 2064-2066'
  - type: 'limit'
    text: '在顾玉京的调酒名单里；酒类同一趟最多 3 件，它常和强尼款、V 款一起挤名额.'
    source: '据 ProbableFoodPack/NpcStock.cs:20, 59'
  - type: 'use'
    text: '可以冷藏：Chill 为真；细长瓶身占 1x3 格.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1827-1828, 1832 + ProbableFoodPack/ChillablePatch.cs:7-10'
sources:
  - source: '饮冰室（顾玉京）'
    detail: '顾玉京到访时从酒类池抽选摆柜，买入修正 -9，赠礼后 -18.(据 ProbableFoodPack/NpcStock.cs:20 + ProbableFoodPack/NpcRuntime.cs:769 + ProbableFoodPack/NpcCakeState.cs:71-77)'
  - source: '普通食品商人的库存替换'
    detail: '也可作为原生食品报盘的替换品；生成权重只有 3，酒精加成后 3.54，属于稀见一档.(据 ProbableFoodPack/VendorSpawning.cs:422-479 + ProbableFoodPack/ItemDef.cs:43-53)'
related:
  - 'visual_probe_20261031_three.drink_26'
  - 'visual_probe_20261031_three.drink_27'
  - 'visual_probe_20261031_three.drink_28'
  - 'visual_probe_20261031_three.drink_29'
notes: '价 99；占 1x3 格；可冷藏；生成权重 3，酒精项乘 1.18 得 3.54.(据 ProbableFoodPack/ItemCatalog.cs:1825-1828, 1834 + ProbableFoodPack/ItemDef.cs:49)'
---
