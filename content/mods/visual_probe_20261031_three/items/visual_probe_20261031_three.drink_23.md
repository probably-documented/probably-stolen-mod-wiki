---
item_id: 'visual_probe_20261031_three.drink_23'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当烈酒喝：酒精等级 4；2x3 的方瓶是本批里占地最大的一档.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1785-1786, 1793, 2064-2066'
  - type: 'limit'
    text: '顾玉京酒池的常备款，每趟到访最多上 3 件酒，它和威士忌、朗姆同池竞争.'
    source: '据 ProbableFoodPack/NpcStock.cs:20, 59'
  - type: 'use'
    text: '可以冷藏：Chill 为真；摆放时要留出 2 格宽.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1790 + ProbableFoodPack/ChillablePatch.cs:7-10'
sources:
  - source: '饮冰室（顾玉京）'
    detail: '顾玉京到访摆货时从酒类池抽中它，再叠上她的买入修正 -9（赠礼后 -18）.(据 ProbableFoodPack/NpcStock.cs:20 + ProbableFoodPack/NpcRuntime.cs:769 + ProbableFoodPack/NpcCakeState.cs:71-77)'
  - source: '普通食品商人的库存替换'
    detail: '拾荒者、食物窃贼的食品货架被替换时同样会抽到它；生成权重 8，酒精项乘 1.18.(据 ProbableFoodPack/VendorSpawning.cs:422-479 + ProbableFoodPack/ItemDef.cs:47-50)'
related:
  - 'visual_probe_20261031_three.drink_24'
  - 'visual_probe_20261031_three.drink_ext_05'
  - 'visual_probe_20261031_three.drink_18'
notes: '价 158；占 2x3 格；可冷藏；生成权重 8，酒精项乘 1.18.(据 ProbableFoodPack/ItemCatalog.cs:1783-1786, 1792 + ProbableFoodPack/ItemDef.cs:43-53)'
---
