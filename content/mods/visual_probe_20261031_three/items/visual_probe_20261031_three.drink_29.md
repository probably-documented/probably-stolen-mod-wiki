---
item_id: 'visual_probe_20261031_three.drink_29'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当 2 级酒精饮品喝：冷萃龙井、草本金酒与白葡萄汁只写在描述里，建物品时只按 AlcoholLevel=2 调 InitAlcohol，没有配方或原料字段.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1903-1920, 2064-2066 + ProbableFoodPack/ItemDef.cs:5-41'
  - type: 'limit'
    text: '饮冰室酒池里最难抽的一件：抽签代码给它单独 0.01 的权重，其余每件都是 1，单个酒类名额的中签率约万分之五.'
    source: '据 ProbableFoodPack/NpcStock.cs:20, 22, 60-65'
  - type: 'use'
    text: '可冷藏：Chill=true；1x3 细长瓶，AudioKind=1 按玻璃瓶出声.'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1911-1915, 1920 + ProbableFoodPack/ChillablePatch.cs:5-11'
  - type: 'mod'
    text: '原生食品报盘也可能被换成它：先按 mod/原版件数配平（持平时一半概率），再从非 ext 池按 SpawnWeight 抽，酒精项权重 1.18.'
    source: '据 ProbableFoodPack/VendorSpawning.cs:401-422, 432-479 + ProbableFoodPack/ItemDef.cs:43-53'
sources:
  - source: '饮冰室（顾玉京）'
    detail: '她到访时从拼接后的酒池抽货摆柜；drink_29 的权重是 GiviWeight 0.01，每趟酒类最多 3 件；买入修正 -9，送过真空江南桂花糕后 -18，整摊买下另有 8% 批发折扣.(据 ProbableFoodPack/NpcStock.cs:20-29, 49-65 + ProbableFoodPack/NpcRuntime.cs:605-607 + ProbableFoodPack/NpcCakeState.cs:71-77)'
    probability: '每个酒类名额约 0.05%'
  - source: '普通食品商人的库存替换'
    detail: '顾客带单件原生 FOOD/BREVAGE 报价时触发替换，由 mod 与原版的成交件数配平决定；它不属于 drink_ext_ 专池，走普通池，权重 1×1.18.(据 ProbableFoodPack/VendorSpawning.cs:411-422, 432-479 + ProbableFoodPack/ItemDef.cs:43-53)'
related:
  - 'visual_probe_20261031_three.drink_27'
  - 'visual_probe_20261031_three.drink_26'
  - 'visual_probe_20261031_three.drink_25'
  - 'visual_probe_20261031_three.npc_card_yin'
notes: '价 288；占 1x3 格；可冷藏；AlcoholLevel=2；生成权重 1（酒精项乘 1.18 得 1.18）；定义未标退役，F9 的 Spawn 下有「Food / Givi''s Private Blend Bottled Cocktail」入口；288 元在 59 件饮品里排第三，仅次于礼盒波本 500、月港干邑 380. 名称与描述来自 zh.csv:179-180.(据 ProbableFoodPack/ItemCatalog.cs:1903-1921 + ProbableFoodPack/ItemModule.cs:38-50)'
---
