---
item_id: 'artificial_vagina_breasts_pussy_inverted'
mod: probably_adult_goods
title: ''
usage:
  - type: 'drag-target'
    text: '放进 [[dragon_collection_case]] 收纳:收藏柜只接收带 ADULT_PRODUCT 类型的物品,飞机杯符合条件'
    source: '据 ContainerFactory.cs:60'
  - type: 'showcase'
    text: '摆进店铺展示柜,计入成人用品总值,用来把进店买家抬到更高档:总值 ≥1 来下层买家、≥145 来中层、≥300 且第 14 天后来上层'
    source: '据 Patch_ShowcaseCustomer.cs:15-28、ShowcaseClients.cs:308-322'
  - type: 'sell'
    text: '卖给成人用品买家:三类买家都只买 ADULT_PRODUCT 类型的货;带奢侈品类型,基础价 360,是本 mod 最贵的飞机杯'
    source: '据 ShowcaseClients.cs:301;价格与类型据数据与 物品标签价格.csv 第 32 行'
sources:
  - source: '黑市奢侈品货架'
    detail: '黑市皮条客的奢侈品补货按 artificial_vagina 标签进货(该标签权重 15),两次尝试'
    probability: '每次按 10 + max(-5, 黑市声望/5) + 8 的档位判定(据 MerchantStock.cs:33-40、67-70、84-87)'
  - source: '拾荒者与黑市日用品货架'
    detail: '两边都按 artificial_vagina 标签进货,拾荒者权重 15、黑市权重 10;每次进 1 件'
    probability: '日用品档位随声望浮动(据 MerchantStock.cs:8-26、52-60)'
  - source: '拾荒掉落'
    detail: '家居拾取表挂了倒模池,抽到后按池内权重选具体型号'
    probability: '表权重 2,随「拾取概率倍率」缩放(据 LootHooks.cs:40)'
related:
  - 'artificial_vagina_breasts_pussy'
  - 'artificial_vagina_ass'
  - 'artificial_vagina_pink'
  - 'artificial_vagina_tenga'
notes: '占地 3×3,基础价 360,类型里多一条奢侈品(据数据与 物品标签价格.csv 第 32 行)。品质在生成时随机,五档权重为 8/18/40/24/10(据 QualityHelper.cs:5-12、ItemRegistry.cs:138-148)。'
---
