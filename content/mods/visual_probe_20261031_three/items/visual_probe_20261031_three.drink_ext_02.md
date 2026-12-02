---
item_id: 'visual_probe_20261031_three.drink_ext_02'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当 2 级清酒喝：与赤道椰香朗姆同价 138，酒精只有它的一半（2 对 4），适合要低度的时候.'
    source: '据 ProbableFoodPack/AdditionalDrinkCatalog.cs:38-42 + ProbableFoodPack/ItemCatalog.cs:2064-2066 + ProbableFoodPack/AdditionalDrinkCatalog.cs:170-174'
  - type: 'use'
    text: '可冷藏：Chill=true；2x3 瓶身、AudioKind=1；「柚子风味」没有对应的原料或 buff 字段，只按酒精初始化.'
    source: '据 ProbableFoodPack/AdditionalDrinkCatalog.cs:40-43, 46 + ProbableFoodPack/ChillablePatch.cs:5-11 + ProbableFoodPack/ItemDef.cs:5-41'
  - type: 'limit'
    text: '在顾玉京扩编池里算酒（ext_01 至 ext_12），每趟 3 件酒的上限要和桂花酿、礼盒波本这些高价货一起挤.'
    source: '据 ProbableFoodPack/NpcStock.cs:24-29, 57-59'
  - type: 'mod'
    text: '换货池的 ext 专池命中率 1%，命中后与另外 26 件 ext 等权，138 元的低价不会让它更常见.'
    source: '据 ProbableFoodPack/NpcOrdinaryPool.cs:12-19 + ProbableFoodPack/VendorSpawning.cs:453-479'
sources:
  - source: '饮冰室（顾玉京）'
    detail: '她到访时在 20 件酒类候选里等权抽 3 件封顶；ext_02 与椰香朗姆、清酒之外的其他 ext 酒抢同一批名额；买入修正 -9，赠桂花糕后 -18.(据 ProbableFoodPack/NpcStock.cs:28-29, 49-65 + ProbableFoodPack/NpcRuntime.cs:605-607 + ProbableFoodPack/NpcCakeState.cs:71-77)'
    probability: '每个酒类名额约 5%'
  - source: '普通食品商人的库存替换'
    detail: '原生 FOOD/BREVAGE 单件报价、非农夫客户端、1% ext 分支三者同时成立才进池；27 件 ext 权重一样.(据 ProbableFoodPack/VendorSpawning.cs:411-422, 453-479 + ProbableFoodPack/NpcOrdinaryPool.cs:12-19)'
    probability: '约 0.02%'
related:
  - 'visual_probe_20261031_three.drink_ext_01'
  - 'visual_probe_20261031_three.drink_ext_08'
  - 'visual_probe_20261031_three.npc_card_yin'
notes: '价 138；占 2x3 格；可冷藏；AlcoholLevel=2；AudioKind=1；定义未标退役，F9 的 Spawn 下有「Food / Orbital Yuzu Sake」入口；138 元与本组椰香朗姆并列第二便宜. 名称与描述来自 zh.csv:193-194.(据 ProbableFoodPack/AdditionalDrinkCatalog.cs:31-49 + ProbableFoodPack/ItemModule.cs:38-50)'
---
