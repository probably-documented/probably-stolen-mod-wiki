---
item_id: 'fantasy_dragon_7'
mod: probably_adult_goods
title: ''
usage:
  - type: 'drag-target'
    text: '放进 [[dragon_display_case]] 的第 7 格:该格只收 fantasy_dragon_7,放其它型号会被拒绝;空槽时显示Ⅶ型剪影'
    source: '据 DragonDisplayCase.cs:11、43、49-57'
  - type: 'drag-target'
    text: '放进 [[dragon_collection_case]] 收纳:收藏柜只接收带 ADULT_PRODUCT 类型的物品,幻龙符合条件'
    source: '据 ContainerFactory.cs:60'
  - type: 'showcase'
    text: '摆进店铺展示柜,计入成人用品总值,用来把进店买家抬到更高档:总值 ≥1 来下层买家、≥145 来中层、≥300 且第 14 天后来上层'
    source: '据 Patch_ShowcaseCustomer.cs:15-28、ShowcaseClients.cs:308-322'
  - type: 'sell'
    text: '卖给成人用品买家:三类买家都只买 ADULT_PRODUCT 类型的货'
    source: '据 ShowcaseClients.cs:301'
sources:
  - source: '黑市奢侈品货架'
    detail: '黑市皮条客的奢侈品补货按 dildo_fantasy_dragon 标签进货(该标签权重 45),两次尝试'
    probability: '每次按 10 + max(-5, 黑市声望/5) + 8 的档位判定(据 MerchantStock.cs:67-70、84-87)'
  - source: '上层区代购进货'
    detail: '上层区代购先按 100% 进一件幻龙,再按档位追加一件幻龙、飞机杯或电动玩具;追加幻龙时在九型里按池内权重抽'
    probability: '追加档位为 40 + max(-10, 上层声望/2)(据 ShowcaseClients.cs:261-266)'
  - source: '拾荒'
    detail: '家居拾取表挂了幻龙池,表权重 1.5,随「拾取概率倍率」缩放'
    probability: '表权重 1.5 × 倍率,九型均分(据 LootHooks.cs:39);对应哪种拾荒容器待补充'
related:
  - 'dragon_display_case'
  - 'dragon_collection_case'
  - 'fantasy_dragon_6'
  - 'fantasy_dragon_8'
notes: '占地 2×3,基础价 144(据数据)。品质在生成时随机,五档权重为 8/18/40/24/10(据 QualityHelper.cs:5-12、ItemRegistry.cs:138-148);陈列盒只看 id、不看品质。'
---
