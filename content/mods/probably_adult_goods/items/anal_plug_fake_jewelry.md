---
item_id: 'anal_plug_fake_jewelry'
mod: probably_adult_goods
title: ''
usage:
  - type: 'drag-target'
    text: '放进 [[dragon_collection_case]] 收纳:收藏柜只接收带 ADULT_PRODUCT 类型的物品,肛塞符合条件'
    source: '据 ContainerFactory.cs:60'
  - type: 'showcase'
    text: '摆进店铺展示柜,计入成人用品总值,用来把进店买家抬到更高档:总值 ≥1 来下层买家、≥145 来中层、≥300 且第 14 天后来上层'
    source: '据 Patch_ShowcaseCustomer.cs:15-28、ShowcaseClients.cs:308-322'
  - type: 'sell'
    text: '卖给成人用品买家:三类买家都只买 ADULT_PRODUCT 类型的货,基础价 36,是全 mod 最便宜的肛塞'
    source: '据 ShowcaseClients.cs:301;价格据数据'
sources:
  - source: '拾荒者与黑市货架'
    detail: '拾荒者杂货/日用品与黑市日用品都按 plug 标签进货(权重分别为 20、15、12);每次进 1 件'
    probability: '日用品档位随声望浮动,杂货档位固定 8(据 MerchantStock.cs:8-26、42-50、54、57-60、103)'
  - source: '拾荒掉落'
    detail: '垃圾场普通表与模块通用表挂了肛塞池,抽到后按池内权重选具体型号'
    probability: '两张表权重各 5,随「拾取概率倍率」缩放(据 LootHooks.cs:34、36)'
  - source: '肛塞池兜底'
    detail: '拾荒抽到肛塞池但池子为空时,游戏用假宝石肛塞顶替(据 LootHooks.cs:92-103)'
related:
  - 'anal_beads'
  - 'anal_beads_tail_cat'
  - 'anal_beads_tail_bunny'
  - 'Maid''sTail'
notes: '占地 2×2,基础价 36(据数据)。品质在生成时随机,五档权重为 8/18/40/24/10(据 QualityHelper.cs:5-12、ItemRegistry.cs:138-148)。'
---
