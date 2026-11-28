---
item_id: 'electric_dildo'
mod: probably_adult_goods
title: ''
usage:
  - type: 'drag-target'
    text: '往电池仓里装一枚通用能量电池:槽里有电能时切换成通电外观,断电后换回普通外观;槽里的电池还会算进售价。'
    source: '据 ElectricDildoFactory.cs:39、49-56、93-105'
  - type: 'sell'
    text: '售价按 (320+电池价值)×1.2 计算;卖给顾客时不会因为电池槽里的内容被拒收。'
    source: '据 ElectricDildoFactory.cs:117-129、Patch_ElectricDildoContents.cs:8-13'
  - type: 'use'
    text: '成人用途:带加热、振动、摇摆等功能,没电时也能当普通假阳具使用。'
    source: '据 ProbablyAdultGoods.Localization.zh.csv:115'
  - type: 'drag-target'
    text: '放进收藏柜收纳:柜子只收带成人用品类型的物品。'
    source: '据 ContainerFactory.cs:60'
sources:
  - source: '拾荒(假阳具/电动玩具)'
    detail: '垃圾场普通表的假阳具标签权重 17;全模块表与工具表的电动玩具标签权重分别为 5 与 3。它同时挂在两张标签下。'
    probability: '随拾取概率倍率缩放(据 LootHooks.cs:33、37-38)'
  - source: '商人进货'
    detail: '拾荒者家居池与普通池各给假阳具 25、电动玩具 5 的份额;黑市奢侈品池给电动玩具 25;上层代购按 40+声望/2 的概率抽电动玩具。'
    probability: '据 MerchantStock.cs:11、15、36、46、49 与 ShowcaseClients.cs:266'
related:
  - 'bullet_vibrator'
  - 'box_electric_dildo'
  - 'box_bullet_vibrator'
  - "Amethyst'Heart"
notes: '空机价 320、2×4;带容器与重要物品标签,但只开放一个电池槽(据 ElectricDildoFactory.cs:23-40)。生成时带随机品质(据 ItemRegistry.cs:44、138-148)。'
---
