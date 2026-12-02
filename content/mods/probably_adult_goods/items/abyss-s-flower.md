---
item_id: 'abyss-s-flower'
mod: probably_adult_goods
title: ''
usage:
  - type: 'use'
    text: '活体玩具:干枯状态下靠水蒸气和微量光照存活,吸收营养液或人体体液后几分钟内恢复活性;水分充足时会在体表分泌有润滑作用的无害代谢物。'
    source: '据 ProbablyAdultGoods.Localization.zh.csv:109'
  - type: 'sell'
    text: '奇珍且按「无限出售」处理:基础价取上限 320,卖给按预算购物的买家时无视预算上限,成交价按买家的预算结算。'
    source: '据 ItemSheet.cs:12-17、118-122、Patch_UnlimitedSalePayout.cs:11-43'
  - type: 'drag-target'
    text: '放进收藏柜收纳:柜子只收带成人用品类型的物品,深渊之花符合条件。'
    source: '据 ContainerFactory.cs:60'
sources:
  - source: '拾荒(奇珍)'
    detail: '垃圾场普通分组与新鲜分组各挂一张奇珍拾取表,抽到后按奇珍池内权重等权选具体型号;必须先打开模组设置里的「拾取奇珍」。'
    probability: '分组权重 4,随拾取概率倍率缩放(据 LootHooks.cs:45-49)'
  - source: '商人进货'
    detail: '所有商人进货抽取都显式跳过奇珍,所以它不会出现在供货商、皮条客或代购的货里。'
    probability: '不进商人池(据 ItemCatalog.cs:207)'
related:
  - "Amethyst'Heart"
  - "Maid'sTail"
  - 'fantasy_dragon_7'
  - 'dildo_purple'
notes: '基础价按上限 320、占地 4×6;作为奇珍品质固定为全新而非随机(据 ItemSheet.cs:12-17、ItemRegistry.cs:42、138-148)。奇珍开关关闭时两处拾荒都不会出(据 LootHooks.cs:45-50)。'
---
