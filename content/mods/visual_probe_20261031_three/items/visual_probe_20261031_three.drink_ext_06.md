---
item_id: 'visual_probe_20261031_three.drink_ext_06'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当 4 级干邑喝：380 元是饮品里第二贵，仅次于 500 元的礼盒波本；酒精 4 级与它同档.'
    source: '据 ProbableFoodPack/AdditionalDrinkCatalog.cs:126, 130 + ProbableFoodPack/ItemCatalog.cs:2064-2066'
  - type: 'use'
    text: '可冷藏：Chill=true；2x3 厚玻璃瓶、AudioKind=1；「封印完好」只写在描述里，没有开瓶流程或额外步骤.'
    source: '据 ProbableFoodPack/AdditionalDrinkCatalog.cs:128-131, 134 + ProbableFoodPack/ChillablePatch.cs:5-11 + ProbableFoodPack/ItemDef.cs:5-41'
  - type: 'limit'
    text: '顾玉京扩编池里算酒，每趟酒类 3 件；380 元的高价不影响等权抽签，抽中后才有价格差.'
    source: '据 ProbableFoodPack/NpcStock.cs:20, 24-29, 57-59'
  - type: 'mod'
    text: '只有 1% ext 分支能把它换进原生报盘，27 件 ext 权重相同，干邑与低价甜酒同权.'
    source: '据 ProbableFoodPack/NpcOrdinaryPool.cs:12-19 + ProbableFoodPack/VendorSpawning.cs:453-479'
sources:
  - source: '饮冰室（顾玉京）'
    detail: 'ext_06 在酒池权重 1，她每趟摆 2-7 件、酒类最多 3 件；买入修正 -9，送过真空江南桂花糕后 -18，整摊 8% 批发.(据 ProbableFoodPack/NpcStock.cs:24-29, 49-65 + ProbableFoodPack/NpcRuntime.cs:605-607 + ProbableFoodPack/NpcCakeState.cs:71-77)'
    probability: '每个酒类名额约 5%'
  - source: '普通食品商人的库存替换'
    detail: '非农夫的原生 FOOD/BREVAGE 报价在 1% ext 分支命中后，从 27 件 ext 里等权抽；干邑的 380 元不改变权重.(据 ProbableFoodPack/VendorSpawning.cs:453-479 + ProbableFoodPack/NpcOrdinaryPool.cs:12-19 + ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '约 0.02%'
related:
  - 'visual_probe_20261031_three.drink_ext_05'
  - 'visual_probe_20261031_three.drink_ext_03'
  - 'visual_probe_20261031_three.npc_card_yin'
notes: '价 380；占 2x3 格；可冷藏；AlcoholLevel=4；AudioKind=1；定义未标退役，F9 的 Spawn 下有「Food / Moonport Reserve Cognac」入口；比礼盒版便宜 120、比桂花酿贵 122. 名称与描述来自 zh.csv:201-202.(据 ProbableFoodPack/AdditionalDrinkCatalog.cs:119-137 + ProbableFoodPack/ItemModule.cs:38-50)'
---
