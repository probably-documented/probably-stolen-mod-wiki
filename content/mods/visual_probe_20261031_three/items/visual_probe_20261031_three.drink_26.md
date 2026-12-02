---
item_id: 'visual_probe_20261031_three.drink_26'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当烈性调酒喝：酒精等级 3，比同名平价仿款高一级.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1856, 2064-2066'
  - type: 'limit'
    text: '顾玉京的酒类池收录了它，也收录了杰克款与 V 款；这几支调酒共抢每趟 3 件酒的名额，仿款 drink_28 则被剔除在外.'
    source: '据 ProbableFoodPack/NpcStock.cs:20, 59'
  - type: 'use'
    text: '可以冷藏：Chill 为真；瓶口烟熏盐包不影响格数，仍是 1x3.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1848-1849, 1853 + ProbableFoodPack/ChillablePatch.cs:7-10'
sources:
  - source: '饮冰室（顾玉京）'
    detail: '她到访摆货时从酒类池抽中后直接上柜；买入修正 -9，送过真空江南桂花糕后 -18.(据 ProbableFoodPack/NpcStock.cs:20 + ProbableFoodPack/NpcRuntime.cs:769 + ProbableFoodPack/NpcCakeState.cs:71-77)'
  - source: '普通食品商人的库存替换'
    detail: '替换原生食品报盘时按生成权重 3 抽取，酒精项乘 1.18.(据 ProbableFoodPack/VendorSpawning.cs:422-479 + ProbableFoodPack/ItemDef.cs:47-50)'
related:
  - 'visual_probe_20261031_three.drink_25'
  - 'visual_probe_20261031_three.drink_28'
  - 'visual_probe_20261031_three.drink_27'
notes: '价 119；占 1x3 格；可冷藏；生成权重 3，酒精项乘 1.18.(据 ProbableFoodPack/ItemCatalog.cs:1846-1849, 1855 + ProbableFoodPack/ItemDef.cs:43-53)'
---
