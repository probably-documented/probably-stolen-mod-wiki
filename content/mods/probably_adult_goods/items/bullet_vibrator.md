---
item_id: 'bullet_vibrator'
mod: probably_adult_goods
title: ''
usage:
  - type: 'drag-target'
    text: '往电池槽里装一枚通用能量电池:有电时按带电状态出售,售价变成 (100+电池价值)×1.2;没电则按裸机 100 计。'
    source: '据 BulletVibratorFactory.cs:24、57-69'
  - type: 'sell'
    text: '带成人用品与电动玩具类型,可以卖给成人用品买家;卖给顾客时不会因为电池槽里装了东西而被拒收。'
    source: '据 ItemRegistry.cs:43、Patch_ElectricDildoContents.cs:8-13'
  - type: 'drag-target'
    text: '放进收藏柜收纳:柜子只收带成人用品类型的物品。'
    source: '据 ContainerFactory.cs:60'
sources:
  - source: '拾荒(电动玩具)'
    detail: '全模块表的电动玩具标签权重 5,工具表权重 3,标签内按目录权重等权抽取。'
    probability: '随拾取概率倍率缩放(据 LootHooks.cs:37-38)'
  - source: '商人进货'
    detail: '拾荒者家居池与普通池各给电动玩具 5 的份额,黑市家居池 3、黑市奢侈品池 25;抽中后还要过各池自身的概率判定。'
    probability: '据 MerchantStock.cs:15、25、40、49'
related:
  - 'box_bullet_vibrator'
  - 'electric_dildo'
  - 'box_electric_dildo'
  - "Amethyst'Heart"
notes: '价格 100、2×2;生成时带随机品质(权重 8/18/40/24/10)(据 QualityHelper.cs:5-26)。装电池只改变售价,不改外观(据 BulletVibratorFactory.cs:57-69)。'
---
