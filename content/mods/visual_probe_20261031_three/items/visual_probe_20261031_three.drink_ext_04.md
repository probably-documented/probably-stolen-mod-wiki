---
item_id: 'visual_probe_20261031_three.drink_ext_04'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当 2 级利口酒喝：148 元只比柚子清酒贵 10，酒精同为 2 级；「真樱桃」是文案，没有原料字段.'
    source: '据 ProbableFoodPack/AdditionalDrinkCatalog.cs:82, 86 + ProbableFoodPack/ItemCatalog.cs:2064-2066 + ProbableFoodPack/ItemDef.cs:5-41'
  - type: 'use'
    text: '可冷藏：Chill=true；2x3 瓶身、AudioKind=1；深红瓶色由贴图决定，定义里没有颜色字段.'
    source: '据 ProbableFoodPack/AdditionalDrinkCatalog.cs:84-87, 90 + ProbableFoodPack/ItemCatalog.cs:2076 + ProbableFoodPack/ChillablePatch.cs:5-11'
  - type: 'limit'
    text: '在顾玉京酒池里与另外 19 件酒等权，每趟酒类 3 件封顶，利口酒不比别的酒优先.'
    source: '据 ProbableFoodPack/NpcStock.cs:28-29, 57-59'
  - type: 'mod'
    text: '原生食品报价替换时，它只能从 1% 的 ext 分支漏出，且农夫客户端被排除在外.'
    source: '据 ProbableFoodPack/NpcOrdinaryPool.cs:12-19 + ProbableFoodPack/VendorSpawning.cs:453-479'
sources:
  - source: '饮冰室（顾玉京）'
    detail: '她在 20 件酒类候选里抽 3 件封顶；ext_04 权重 1，买入修正 -9，赠桂花糕后 -18，整摊 8% 批发.(据 ProbableFoodPack/NpcStock.cs:28-29, 49-65 + ProbableFoodPack/NpcRuntime.cs:605-607 + ProbableFoodPack/NpcCakeState.cs:71-77)'
    probability: '每个酒类名额约 5%'
  - source: '普通食品商人的库存替换'
    detail: '只有非农夫的原生食品报价加上 1% ext 分支才换得到；27 件 ext 均分，148 元不算高价也不算低价.(据 ProbableFoodPack/VendorSpawning.cs:453-479 + ProbableFoodPack/NpcOrdinaryPool.cs:12-19 + ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '约 0.02%'
related:
  - 'visual_probe_20261031_three.drink_ext_02'
  - 'visual_probe_20261031_three.drink_ext_01'
  - 'visual_probe_20261031_three.npc_card_yin'
notes: '价 148；占 2x3 格；可冷藏；AlcoholLevel=2；AudioKind=1；定义未标退役，F9 的 Spawn 下有「Food / Black Cherry Liqueur」入口；比桂花酿便宜 110. 名称与描述来自 zh.csv:197-198.(据 ProbableFoodPack/AdditionalDrinkCatalog.cs:75-93 + ProbableFoodPack/ItemModule.cs:38-50)'
---
