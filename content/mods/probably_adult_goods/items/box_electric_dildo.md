---
item_id: 'box_electric_dildo'
mod: probably_adult_goods
title: ''
usage:
  - type: 'activate'
    text: '激活开箱:盒子销毁,在原地得到一支品质固定的全新电动假阳具,但盒里没有电池。'
    source: '据 SealedToyFactory.cs:49-92'
  - type: 'sell'
    text: '密封商品,不能打开也没有电量显示,默认全新;基础价 384,等于裸机 320 加 20%。'
    source: '据 SealedToyFactory.cs:7-14、ItemCatalog.cs:295-306'
  - type: 'drag-target'
    text: '放进收藏柜收纳:柜子只收带成人用品类型的物品,未拆封的电动款也符合条件。'
    source: '据 ContainerFactory.cs:60'
sources:
  - source: '拾荒(电动玩具)'
    detail: '全模块表的电动玩具标签权重 5,工具表权重 3,标签内按目录权重等权抽取。'
    probability: '随拾取概率倍率缩放(据 LootHooks.cs:37-38)'
  - source: '商人进货'
    detail: '拾荒者家居池与普通池各给电动玩具 5 的份额,黑市家居池 3、黑市奢侈品池 25;按商人权重 1000/384 折算后约 2。'
    probability: '据 MerchantStock.cs:15、25、40、49 与 ItemSheet.cs:56-77'
related:
  - 'electric_dildo'
  - 'box_bullet_vibrator'
  - 'bullet_vibrator'
  - "Amethyst'Heart"
notes: '价格 384、2×4;文案写「相对裸机加价 10%」,代码实际按 20% 计算(据 ProbablyAdultGoods.Localization.zh.csv:119 与 SealedToyFactory.cs:7-9、14)。开箱得到的是全新品质的本体(据 SealedToyFactory.cs:94-105)。'
---
