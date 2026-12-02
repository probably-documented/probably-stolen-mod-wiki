---
item_id: 'visual_probe_20261031_three.drink_28'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当低价调酒喝：酒精等级 2，比原版强尼款低一级，仍是酒精饮品.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1898, 2064-2066'
  - type: 'limit'
    text: '被显式排除在顾玉京的抽选之外：抽选前先过滤掉 drink_28，她的柜台上不会出现这一件.'
    source: '据 ProbableFoodPack/NpcStock.cs:46-48'
  - type: 'use'
    text: '可以冷藏：Chill 为真；仿的是 1x3 的细长瓶，格子也算得一样.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1890-1891, 1895 + ProbableFoodPack/ChillablePatch.cs:7-10'
sources:
  - source: '普通食品商人的库存替换'
    detail: '唯一入口是原生食品货架的替换：生成权重 9，酒精项乘 1.18，在拾荒者与食物窃贼处都可能刷出.(据 ProbableFoodPack/VendorSpawning.cs:422-479 + ProbableFoodPack/ItemDef.cs:47-50)'
  - source: '顾玉京（明确剔除）'
    detail: 'PickYinWithTier 组装抽选池时写了 where k != drink_28，所以饮冰室永远不进这一件.(据 ProbableFoodPack/NpcStock.cs:46-48)'
related:
  - 'visual_probe_20261031_three.drink_26'
  - 'visual_probe_20261031_three.drink_25'
  - 'visual_probe_20261031_three.drink_27'
notes: '价 55；占 1x3 格；可冷藏；生成权重 9，酒精项乘 1.18；顾玉京不收.(据 ProbableFoodPack/ItemCatalog.cs:1888-1891, 1897 + ProbableFoodPack/NpcStock.cs:47)'
---
