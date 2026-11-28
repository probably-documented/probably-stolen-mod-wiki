---
item_id: 'anal_beads_tail_bunny'
mod: probably_adult_goods
title: ''
usage:
  - type: 'drag-target'
    text: '放进 [[dragon_collection_case]] 收纳:收藏柜只接收带 ADULT_PRODUCT 类型的物品,兔尾肛塞符合条件'
    source: '据 ContainerFactory.cs:60'
  - type: 'showcase'
    text: '摆进店铺展示柜,计入成人用品总值,用来把进店买家抬到更高档:总值 ≥1 来下层买家、≥145 来中层、≥300 且第 14 天后来上层'
    source: '据 Patch_ShowcaseCustomer.cs:15-28、ShowcaseClients.cs:308-322'
  - type: 'sell'
    text: '卖给成人用品买家:三类买家都只买 ADULT_PRODUCT 类型的货,基础价 126'
    source: '据 ShowcaseClients.cs:301;价格据数据'
sources:
  - source: '拾荒者货架'
    detail: '拾荒者杂货补货按 plug 标签(权重 20)进货,日用品补货也带 plug 标签(权重 15);每次进 1 件'
    probability: '日用品档位为 25 + max(-15, 下层声望/2),杂货档位固定 8(据 MerchantStock.cs:8-16、42-50、54、103)'
  - source: '黑市日用品货架'
    detail: '黑市皮条客的日用品补货按 plug 标签(权重 12)进货,两次尝试'
    probability: '每次按 25 + max(-15, 黑市声望/2) 判定(据 MerchantStock.cs:18-26、57-60)'
  - source: '拾荒掉落'
    detail: '垃圾场普通表与模块通用表都挂了肛塞池,抽到后按池内权重选具体型号'
    probability: '两张表权重各 5,随「拾取概率倍率」缩放(据 LootHooks.cs:34、36)'
related:
  - 'anal_beads'
  - 'anal_beads_tail_cat'
  - 'anal_plug_fake_jewelry'
  - 'Maid''sTail'
notes: '占地 3×2,基础价 126(据数据)。品质在生成时随机,五档权重为 8/18/40/24/10(据 QualityHelper.cs:5-12、ItemRegistry.cs:138-148)。'
---
