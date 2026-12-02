---
item_id: 'visual_probe_20261031_three.drink_ext_09'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当 4 级波本喝：178 元比同强度的月港干邑便宜 202，比礼盒版便宜 322；枫糖甜润只在描述里.'
    source: '据 ProbableFoodPack/AdditionalDrinkCatalog.cs:192, 196 + ProbableFoodPack/ItemCatalog.cs:2064-2066'
  - type: 'use'
    text: '可冷藏：Chill=true；2x3 瓶身、AudioKind=1；与 ext_05 的礼盒版是同一支酒的普通装，包装不同、格数是 2x3 对 3x3.'
    source: '据 ProbableFoodPack/AdditionalDrinkCatalog.cs:194-197, 200 + ProbableFoodPack/AdditionalDrinkCatalog.cs:106-109 + ProbableFoodPack/ChillablePatch.cs:5-11'
  - type: 'limit'
    text: '在顾玉京扩编池里算酒，每趟酒类最多 3 件；和 ext_05、月港干邑一起挤名额.'
    source: '据 ProbableFoodPack/NpcStock.cs:24-29, 57-59'
  - type: 'mod'
    text: '只有 1% ext 分支能换到它，27 件等权，与价格和枫糖文案都无关.'
    source: '据 ProbableFoodPack/NpcOrdinaryPool.cs:12-19 + ProbableFoodPack/VendorSpawning.cs:453-479'
sources:
  - source: '饮冰室（顾玉京）'
    detail: 'ext_09 在酒池权重 1，她每趟摆 2-7 件、酒类至多 3 件；买入修正 -9，送过真空江南桂花糕后 -18，整摊 8% 批发.(据 ProbableFoodPack/NpcStock.cs:24-29, 49-65 + ProbableFoodPack/NpcRuntime.cs:605-607 + ProbableFoodPack/NpcCakeState.cs:71-77)'
    probability: '每个酒类名额约 5%'
  - source: '普通食品商人的库存替换'
    detail: '非农夫的原生 FOOD/BREVAGE 报价命中 1% ext 分支后，27 件 ext 等权抽取；普通装与礼盒版在这里没有区别.(据 ProbableFoodPack/VendorSpawning.cs:453-479 + ProbableFoodPack/NpcOrdinaryPool.cs:12-19 + ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '约 0.02%'
related:
  - 'visual_probe_20261031_three.drink_ext_08'
  - 'visual_probe_20261031_three.drink_ext_05'
  - 'visual_probe_20261031_three.npc_card_yin'
notes: '价 178；占 2x3 格；可冷藏；AlcoholLevel=4；AudioKind=1；定义未标退役，F9 的 Spawn 下有「Food / Federal Maple Bourbon」入口；比礼盒版便宜 322、比桂花酿便宜 80. 名称与描述来自 zh.csv:207-208.(据 ProbableFoodPack/AdditionalDrinkCatalog.cs:185-203 + ProbableFoodPack/ItemModule.cs:38-50)'
---
