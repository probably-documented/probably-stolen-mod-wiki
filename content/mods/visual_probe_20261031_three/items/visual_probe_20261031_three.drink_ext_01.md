---
item_id: 'visual_probe_20261031_three.drink_ext_01'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当 2 级甜酒喝：258 元在四件 2 级 ext 酒里最贵，比柚子清酒贵 120、比黑樱桃利口酒贵 110，酒精档位却相同.'
    source: '据 ProbableFoodPack/AdditionalDrinkCatalog.cs:16, 20 + ProbableFoodPack/ItemCatalog.cs:2064-2066'
  - type: 'use'
    text: '可冷藏：Chill=true；2x3 瓶身，AudioKind=1 走玻璃瓶音效；「地球有机桂花」只是描述文案.'
    source: '据 ProbableFoodPack/AdditionalDrinkCatalog.cs:18-21, 24 + ProbableFoodPack/ChillablePatch.cs:5-11 + ProbableFoodPack/ItemDef.cs:5-41'
  - type: 'limit'
    text: '顾玉京的扩编池收 ext_01 至 ext_28（跳过 13），其中 ext_01 至 ext_12 被算作酒，每趟最多 3 件，酒池共 20 件等权.'
    source: '据 ProbableFoodPack/NpcStock.cs:20, 24-29, 57-59'
  - type: 'mod'
    text: '普通商贩另有一条 1% 的 ext 专池分支，只有非农夫客户端能命中；命中后 27 件 ext 均分，桂花酿没有额外权重.'
    source: '据 ProbableFoodPack/NpcOrdinaryPool.cs:12-19 + ProbableFoodPack/VendorSpawning.cs:453-479'
sources:
  - source: '饮冰室（顾玉京）'
    detail: 'ext 酒在池里权重 1；她每趟摆 2-7 件、酒类至多 3 件；买入修正 -9，赠过桂花糕后 -18，整摊买下走 8% 批发.(据 ProbableFoodPack/NpcStock.cs:24-29, 49-65 + ProbableFoodPack/NpcRuntime.cs:605-607 + ProbableFoodPack/NpcCakeState.cs:71-77)'
    probability: '每个酒类名额约 5%（20 件酒等权）'
  - source: '普通食品商人的库存替换'
    detail: '只在这件原版报价非农夫客户端、且 1% ext 分支命中时出现；随后从 27 件 ext 里等权抽取，SpawnWeight 为 1×1.18.(据 ProbableFoodPack/VendorSpawning.cs:453-479 + ProbableFoodPack/NpcOrdinaryPool.cs:12-19 + ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '约 0.02%（配平 50% × 1% × 1/27）'
related:
  - 'visual_probe_20261031_three.drink_ext_02'
  - 'visual_probe_20261031_three.drink_ext_03'
  - 'visual_probe_20261031_three.npc_card_yin'
notes: '价 258；占 2x3 格；可冷藏；AlcoholLevel=2；AudioKind=1；定义未标退役，F9 的 Spawn 下有「Food / Jinling Osmanthus Wine」入口；258 元是本组里除礼盒版、干邑外的最高价. 名称与描述来自 zh.csv:191-192.(据 ProbableFoodPack/AdditionalDrinkCatalog.cs:9-27 + ProbableFoodPack/ItemModule.cs:38-50)'
---
