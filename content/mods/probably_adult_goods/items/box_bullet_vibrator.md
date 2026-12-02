---
item_id: 'box_bullet_vibrator'
mod: probably_adult_goods
title: ''
usage:
  - type: 'activate'
    text: '激活开箱:盒子销毁,得到一枚品质固定的全新跳蛋,同样不带电池。'
    source: '据 SealedToyFactory.cs:49-92'
  - type: 'sell'
    text: '密封商品,包装完整、默认全新;基础价 120,等于裸机 100 加 20%。'
    source: '据 SealedToyFactory.cs:7-19'
  - type: 'drag-target'
    text: '放进收藏柜收纳:柜子只收带成人用品类型的物品。'
    source: '据 ContainerFactory.cs:60'
sources:
  - source: '拾荒(电动玩具)'
    detail: '全模块表的电动玩具标签权重 5,工具表权重 3,标签内按目录权重等权抽取。'
    probability: '随拾取概率倍率缩放(据 LootHooks.cs:37-38)'
  - source: '商人进货'
    detail: '拾荒者家居池与普通池各给电动玩具 5 的份额,黑市家居池 3、黑市奢侈品池 25;按商人权重 1000/120 折算后约 8。'
    probability: '据 MerchantStock.cs:15、25、40、49 与 ItemSheet.cs:56-77'
related:
  - 'bullet_vibrator'
  - 'box_electric_dildo'
  - 'electric_dildo'
  - 'cock_ring'
notes: '价格 120、2×2;数据备注写「裸机 80 加 20%」,代码里裸机是 100、盒价 120,以代码为准(据 SealedToyFactory.cs:17-19、ItemRegistry.cs:7)。开箱得到全新品质的跳蛋(据 SealedToyFactory.cs:94-105)。'
---
