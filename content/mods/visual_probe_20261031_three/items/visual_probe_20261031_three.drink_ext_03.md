---
item_id: 'visual_probe_20261031_three.drink_ext_03'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当 2 级黄酒喝：168 元卡在柚子清酒 138 与枫糖波本 178 之间，酒精比后者低两级.'
    source: '据 ProbableFoodPack/AdditionalDrinkCatalog.cs:60-64 + ProbableFoodPack/ItemCatalog.cs:2064-2066 + ProbableFoodPack/AdditionalDrinkCatalog.cs:192-196'
  - type: 'use'
    text: '可冷藏：Chill=true；青白陶瓶仍算 2x3，AudioKind=1 按玻璃处理，陶器没有单独的音效档.'
    source: '据 ProbableFoodPack/AdditionalDrinkCatalog.cs:62-65, 68 + ProbableFoodPack/ItemCatalog.cs:2083-2098 + ProbableFoodPack/ChillablePatch.cs:5-11'
  - type: 'limit'
    text: '顾玉京扩编池里 ext_01 至 ext_12 都计作酒，每趟至多 3 件；陈年黄酒不享受例外.'
    source: '据 ProbableFoodPack/NpcStock.cs:20, 24-29, 57-59'
  - type: 'mod'
    text: '普通商贩只有在 1% ext 分支里才可能换到它，27 件 ext 每件权重相同，陶瓶外观不影响抽签.'
    source: '据 ProbableFoodPack/NpcOrdinaryPool.cs:12-19 + ProbableFoodPack/VendorSpawning.cs:453-479'
sources:
  - source: '饮冰室（顾玉京）'
    detail: '她按到访档位摆 2-7 件货，酒类最多 3 件；ext_03 在酒池里权重 1，买入修正 -9，送过真空江南桂花糕后 -18，整摊 8% 批发.(据 ProbableFoodPack/NpcStock.cs:24-29, 49-65 + ProbableFoodPack/NpcRuntime.cs:605-607 + ProbableFoodPack/NpcCakeState.cs:71-77)'
    probability: '每个酒类名额约 5%'
  - source: '普通食品商人的库存替换'
    detail: '顾客带单件原生 FOOD/BREVAGE 报价时，按 mod/原版件数配平后才轮到 ext 分支；ext_03 与另外 26 件 ext 等权.(据 ProbableFoodPack/VendorSpawning.cs:401-422, 432-479 + ProbableFoodPack/NpcOrdinaryPool.cs:12-19)'
    probability: '约 0.02%'
related:
  - 'visual_probe_20261031_three.drink_ext_01'
  - 'visual_probe_20261031_three.drink_ext_06'
  - 'visual_probe_20261031_three.npc_card_yin'
notes: '价 168；占 2x3 格；可冷藏；AlcoholLevel=2；AudioKind=1；定义未标退役，F9 的 Spawn 下有「Food / Red Furnace Aged Huangjiu」入口；「赤炉陈年」不改变任何数值. 名称与描述来自 zh.csv:195-196.(据 ProbableFoodPack/AdditionalDrinkCatalog.cs:53-71 + ProbableFoodPack/ItemModule.cs:38-50)'
---
