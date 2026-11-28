---
item_id: 'condom_002'
mod: probably_adult_goods
title: ''
usage:
  - type: 'drag-target'
    text: '拖进避孕套盒Ⅱ型才能收纳:盒子 4×3 内格、最多 12 只,只认 0.02 规格。'
    source: '据 ContainerFactory.cs:68-92(准入判定在第 92 行)'
  - type: 'sell'
    text: '带成人用品类型,可以摆在柜台卖给成人用品买家;放进展示柜时,里面成人用品的总值决定买家档位。'
    source: '据 ItemRegistry.cs:92-107、ShowcaseClients.cs:301-318'
  - type: 'value'
    text: '装入盒子后按容器价值规则计价,盒内数量越多整盒越值钱。'
    source: '据 ContainerFactory.cs:93、物品标签价格.csv 第 7 行与第 3 行'
sources:
  - source: '商人售卖的避孕套盒Ⅱ型'
    detail: '成人用品供货商、拾荒者日用品与医疗货架、黑市日用品与医疗货架都可能出售盒Ⅱ,盒内随机预装 1~12 只 0.02 规格。'
    probability: '盒内只数 1~12 均匀随机'
  - source: '拾荒混装包'
    detail: '混装包的非保底件有 30% 是完整避孕套,完整套按 1/4/9 的权重抽三型,0.02 是其中权重 4 的一档。'
    probability: '每个非保底件 30%×4/14,约 8.6%'
related:
  - 'box_condom_002'
  - 'condom_001'
  - 'condom_003'
  - 'used_condom_002'
notes: '价格 10;盒Ⅱ与盒Ⅲ型是商人货架上最常见的两款避孕套盒(据 Prebuilt.cs:8-18、ItemCatalog.cs:207)。'
---
