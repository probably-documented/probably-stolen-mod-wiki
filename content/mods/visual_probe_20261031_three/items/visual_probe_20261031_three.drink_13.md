---
item_id: 'visual_probe_20261031_three.drink_13'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '直接饮用：按非酒精食品初始化，热量 0，拿在手里占 1x3 格.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1700-1702, 2068-2071'
  - type: 'use'
    text: '可以冷藏：Chill 为真，冷藏判定直接放行.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1706 + ProbableFoodPack/ChillablePatch.cs:7-10'
  - type: 'limit'
    text: '顾玉京的饮品池按权重抽选，非酒精饮品一次最多带 4 件；她一趟到访总共摆 2-5 件或 5-8 件.'
    source: '据 ProbableFoodPack/NpcStock.cs:18, 58-59'
sources:
  - source: '饮冰室（顾玉京）'
    detail: '她到访摆货时从饮品池抽中后直接摆上柜台；买入修正 -9，送出真空江南桂花糕之后变成 -18.(据 ProbableFoodPack/NpcStock.cs:18 + ProbableFoodPack/NpcRuntime.cs:769, 783 + ProbableFoodPack/NpcCakeState.cs:71-77)'
  - source: '普通食品商人的库存替换'
    detail: '拾荒者与食物窃贼的食品货架被替换时也可能换成它；按生成权重 4 抽取，替换数与原生报盘打平后靠掷硬币决定.(据 ProbableFoodPack/VendorSpawning.cs:422-479 + ProbableFoodPack/ItemDef.cs:43-53 + ProbableFoodPack/BalancePolicy.cs:11-22)'
related:
  - 'visual_probe_20261031_three.drink_14'
  - 'visual_probe_20261031_three.drink_07'
  - 'visual_probe_20261031_three.drink_ext_17'
  - 'visual_probe_20261031_three.jiangnan_osmanthus_cake'
notes: '价 80；占 1x3 格；可冷藏，热量 0；生成权重 4，非酒精不加成.(据 ProbableFoodPack/ItemCatalog.cs:1699-1702, 1708)'
---
