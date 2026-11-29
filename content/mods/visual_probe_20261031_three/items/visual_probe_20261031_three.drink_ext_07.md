---
item_id: 'visual_probe_20261031_three.drink_ext_07'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当 1 级黑啤喝：全 ext 系列唯一的 1 级酒精（其余带酒精的 ext 至少 2 级），95 元也是 ext 里带酒精的最低价.'
    source: '据 ProbableFoodPack/AdditionalDrinkCatalog.cs:148, 152 + ProbableFoodPack/ItemCatalog.cs:2064-2066'
  - type: 'use'
    text: '可冷藏：Chill=true；2x3 瓶身、AudioKind=1；焦香与微苦只在描述里，没有口感或 buff 字段.'
    source: '据 ProbableFoodPack/AdditionalDrinkCatalog.cs:150-153, 156 + ProbableFoodPack/ChillablePatch.cs:5-11 + ProbableFoodPack/ItemDef.cs:5-41'
  - type: 'limit'
    text: '顾玉京把 ext_01 至 ext_12 全算酒，它虽是 1 级也占每趟 3 件酒名额之一.'
    source: '据 ProbableFoodPack/NpcStock.cs:28-29, 57-59'
  - type: 'mod'
    text: '1% ext 分支命中后，它和 26 件 ext 等权；低价不额外加权，Weight 仍是 1.'
    source: '据 ProbableFoodPack/NpcOrdinaryPool.cs:12-19 + ProbableFoodPack/ItemDef.cs:43-53'
sources:
  - source: '饮冰室（顾玉京）'
    detail: '她在 20 件酒类候选里抽 3 件封顶；ext_07 权重 1，买入修正 -9，赠桂花糕后 -18，整摊 8% 批发.(据 ProbableFoodPack/NpcStock.cs:28-29, 49-65 + ProbableFoodPack/NpcRuntime.cs:605-607 + ProbableFoodPack/NpcCakeState.cs:71-77)'
    probability: '每个酒类名额约 5%'
  - source: '普通食品商人的库存替换'
    detail: '只有非农夫的原生 FOOD/BREVAGE 报价命中 1% ext 分支才换得到；低酒精不享受额外概率，27 件均分.(据 ProbableFoodPack/VendorSpawning.cs:453-479 + ProbableFoodPack/NpcOrdinaryPool.cs:12-19)'
    probability: '约 0.02%'
related:
  - 'visual_probe_20261031_three.drink_ext_04'
  - 'visual_probe_20261031_three.drink_ext_02'
  - 'visual_probe_20261031_three.npc_card_yin'
notes: '价 95；占 2x3 格；可冷藏；AlcoholLevel=1；AudioKind=1；定义未标退役，F9 的 Spawn 下有「Food / Colonial Dark Beer」入口；比柚子清酒便宜 43，是 ext 带酒精款里最便宜的. 名称与描述来自 zh.csv:203-204.(据 ProbableFoodPack/AdditionalDrinkCatalog.cs:141-159 + ProbableFoodPack/ItemModule.cs:38-50)'
---
