---
item_id: 'artificial_vagina_breasts_pussy'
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
    text: '卖给成人用品买家:三类买家都只买 ADULT_PRODUCT 类型的货,基础价 240'
    source: '据 ShowcaseClients.cs:301;价格据数据'
sources:
  - source: '拾荒者与黑市日用品货架'
    detail: '两边都按 artificial_vagina 标签进货,拾荒者权重 15、黑市权重 10;每次进 1 件'
    probability: '日用品档位随声望浮动(据 MerchantStock.cs:8-26、52-60)'
  - source: '杂货商与上层区代购'
    detail: '拾荒者杂货按 artificial_vagina 标签(权重 15)进货;上层区代购在幻龙之后按半档概率抽一件飞机杯'
    probability: '杂货档位固定 8,代购追加档位为 (40 + max(-10, 上层声望/2)) / 2(据 MerchantStock.cs:42-50、103;ShowcaseClients.cs:265)'
  - source: '拾荒掉落'
    detail: '家居拾取表挂了倒模池,抽到后按池内权重选具体型号'
    probability: '表权重 2,随「拾取概率倍率」缩放(据 LootHooks.cs:40)'
related:
  - 'artificial_vagina_breasts_pussy_inverted'
  - 'artificial_vagina_pink'
  - 'artificial_vagina_tenga'
  - 'artificial_vagina_ass'
notes: '占地 3×3,基础价 240(据数据)。品质在生成时随机,五档权重为 8/18/40/24/10(据 QualityHelper.cs:5-12、ItemRegistry.cs:138-148)。'
---
