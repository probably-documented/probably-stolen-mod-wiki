---
item_id: 'cock_ring'
mod: probably_adult_goods
title: ''
usage:
  - type: 'use'
    text: '成人用途:阴茎充血后套在根部,用弹力环压住输精管来推迟射精;按风味文字的说法,这种方式并不太可靠。'
    source: '据 ProbablyAdultGoods.Localization.zh.csv:106'
  - type: 'sell'
    text: '带成人用品与 SM 教具类型,可以摆在柜台或展示柜卖给成人用品买家;展示柜里成人用品的总值决定来哪一档买家。'
    source: '据 ItemRegistry.cs:41、130-136、ItemSheet.cs:33、ShowcaseClients.cs:308-323'
  - type: 'drag-target'
    text: '放进收藏柜收纳:柜子只收带成人用品类型的物品,锁精环符合条件。'
    source: '据 ContainerFactory.cs:60'
sources:
  - source: '拾荒(家居表)'
    detail: '家居垃圾表的 SM 教具标签权重为 1,标签内按目录权重等权抽取。'
    probability: '标签权重 1,随模组设置里的拾取概率倍率缩放(据 LootHooks.cs:41)'
  - source: '商人进货'
    detail: '拾荒者家居池与普通池各给 SM 教具 5 的份额,黑市家居池 5、黑市奢侈品池 5;抽中后还要过各池自身的概率判定。'
    probability: '据 MerchantStock.cs:14、23、39、48'
related:
  - 'dildo_red'
  - 'anal_plug_fake_jewelry'
  - 'condom_002'
  - 'box_condom_002'
notes: '价格 28、2×2;没有容器功能,生成时带随机品质(权重 8/18/40/24/10,0 即全新)(据 QualityHelper.cs:5-26)。'
---
