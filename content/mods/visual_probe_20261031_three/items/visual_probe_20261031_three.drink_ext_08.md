---
item_id: 'visual_probe_20261031_three.drink_ext_08'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当 4 级朗姆喝：138 元与柚子清酒同价，酒精却高两级，是 ext 系列里最便宜的 4 级酒.'
    source: '据 ProbableFoodPack/AdditionalDrinkCatalog.cs:170, 174 + ProbableFoodPack/ItemCatalog.cs:2064-2066 + ProbableFoodPack/AdditionalDrinkCatalog.cs:38-42'
  - type: 'use'
    text: '可冷藏：Chill=true；2x3 瓶身、AudioKind=1；标签上的热带海滩属于贴图，不参与数值.'
    source: '据 ProbableFoodPack/AdditionalDrinkCatalog.cs:172-175, 178 + ProbableFoodPack/ItemCatalog.cs:2076 + ProbableFoodPack/ChillablePatch.cs:5-11'
  - type: 'limit'
    text: '顾玉京酒池里的 20 件酒之一，每趟 3 件上限；4 级不会让它在抽签里更靠前.'
    source: '据 ProbableFoodPack/NpcStock.cs:28-29, 57-59'
  - type: 'mod'
    text: '普通商贩的 ext 专池 1% 命中后 27 件均分，价格与酒精等级都不进权重.'
    source: '据 ProbableFoodPack/NpcOrdinaryPool.cs:12-19 + ProbableFoodPack/ItemDef.cs:43-53'
sources:
  - source: '饮冰室（顾玉京）'
    detail: 'ext_08 在顾玉京酒池里权重 1，她每趟摆 2-7 件、酒类最多 3 件；买入修正 -9，赠桂花糕后 -18，整摊 8% 批发.(据 ProbableFoodPack/NpcStock.cs:24-29, 49-65 + ProbableFoodPack/NpcRuntime.cs:605-607 + ProbableFoodPack/NpcCakeState.cs:71-77)'
    probability: '每个酒类名额约 5%'
  - source: '普通食品商人的库存替换'
    detail: '非农夫客户端的原生食品报价在 1% ext 分支命中后，从 27 件 ext 里等权抽；价低与烈度高都不改权重.(据 ProbableFoodPack/VendorSpawning.cs:453-479 + ProbableFoodPack/NpcOrdinaryPool.cs:12-19 + ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '约 0.02%'
related:
  - 'visual_probe_20261031_three.drink_ext_09'
  - 'visual_probe_20261031_three.drink_ext_02'
  - 'visual_probe_20261031_three.npc_card_yin'
notes: '价 138；占 2x3 格；可冷藏；AlcoholLevel=4；AudioKind=1；定义未标退役，F9 的 Spawn 下有「Food / Equatorial Coconut Rum」入口；比月港干邑便宜 242、比枫糖波本便宜 40. 名称与描述来自 zh.csv:205-206.(据 ProbableFoodPack/AdditionalDrinkCatalog.cs:163-181 + ProbableFoodPack/ItemModule.cs:38-50)'
---
