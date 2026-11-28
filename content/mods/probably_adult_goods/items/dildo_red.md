---
item_id: 'dildo_red'
mod: probably_adult_goods
title: ''
usage:
  - type: 'sell'
    text: '带成人用品与假阳具类型,可以摆在柜台卖给成人用品买家;放进展示柜时,里面成人用品的总值决定来哪一档买家。'
    source: '据 ItemRegistry.cs:122-128、ShowcaseClients.cs:301-318'
  - type: 'drag-target'
    text: '可以放进收藏柜:柜子只收带成人用品类型的物品,假阳具符合条件。'
    source: '据 ContainerFactory.cs:60'
sources:
  - source: '成人用品供货商'
    detail: '开场固定抽 1 件 dildo 标签的商品,预算 400;该型号在标签内的商人权重按 1000/价格 算得 26。'
    probability: '首批 100% 抽 dildo 标签'
  - source: '黑市皮条客'
    detail: '开场固定抽 1 件 dildo 标签的商品,预算 600,货物带赃物标记;抽取权重与供货商相同。'
    probability: '首批 100% 抽 dildo 标签'
  - source: '拾荒'
    detail: '垃圾场普通表的 dildo 标签权重 17,标签内按目录权重等权;该型号在 13 个 dildo 条目中占 1/13。'
    probability: 'dildo 标签内 1/13'
related:
  - 'dildo_pink_slim'
  - 'dildo_pink_thick'
  - 'dildo_purple'
  - 'fantasy_dragon_5'
  - 'dragon_collection_case'
notes: '价格 38、1×3,是四款普通假阳具里最细最小的一款;生成时带随机品质,品质 0~4 的权重为 8/18/40/24/10,0 即全新(据 QualityHelper.cs:5-26)。'
---
