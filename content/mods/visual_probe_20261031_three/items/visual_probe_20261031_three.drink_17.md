---
item_id: 'visual_probe_20261031_three.drink_17'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当酒精饮品喝：酒精等级 3，建物品时走 InitAlcohol 初始化.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1751, 2064-2066'
  - type: 'limit'
    text: '在顾玉京的酒类池里；她一趟最多摆 3 件酒，抽满就停，其余名额留给软饮.'
    source: '据 ProbableFoodPack/NpcStock.cs:20, 59'
  - type: 'use'
    text: '可以冷藏：Chill 为真，适合先放进冷柜再拿出来喝.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1748 + ProbableFoodPack/ChillablePatch.cs:7-10'
sources:
  - source: '饮冰室（顾玉京）'
    detail: '从她的酒类池抽中后摆上柜台；买入修正 -9，赠出桂花糕后 -18.(据 ProbableFoodPack/NpcStock.cs:20 + ProbableFoodPack/NpcRuntime.cs:769 + ProbableFoodPack/NpcCakeState.cs:71-77)'
  - source: '普通食品商人的库存替换'
    detail: '也会作为替换品出现在拾荒者与食物窃贼的货架上；生成权重 8，酒精项再乘 1.18.(据 ProbableFoodPack/VendorSpawning.cs:422-479 + ProbableFoodPack/ItemDef.cs:47-50)'
related:
  - 'visual_probe_20261031_three.drink_18'
  - 'visual_probe_20261031_three.drink_ext_03'
  - 'visual_probe_20261031_three.drink_28'
notes: '价 128；占 1x2 格；可冷藏；生成权重 8，酒精项乘 1.18.(据 ProbableFoodPack/ItemCatalog.cs:1741-1744, 1750 + ProbableFoodPack/ItemDef.cs:43-53)'
---
