---
item_id: 'condom_003'
mod: probably_adult_goods
title: ''
usage:
  - type: 'drag-target'
    text: '拖进避孕套盒Ⅲ型才能收纳:盒子 4×3 内格、最多 12 只,只认 0.03 规格,装其它厚度会被拒绝。'
    source: '据 ContainerFactory.cs:68-92(准入判定在第 92 行)'
  - type: 'sell'
    text: '带成人用品类型,可以摆在柜台卖给成人用品买家;放进展示柜时,里面成人用品的总值决定买家档位。'
    source: '据 ItemRegistry.cs:92-107、ShowcaseClients.cs:301-318'
  - type: 'value'
    text: '装入盒子后按容器价值规则计价,盒内数量越多整盒越值钱。'
    source: '据 ContainerFactory.cs:93、物品标签价格.csv 第 8 行与第 4 行'
sources:
  - source: '商人售卖的避孕套盒Ⅲ型'
    detail: '成人用品供货商、拾荒者日用品与医疗货架、黑市日用品与医疗货架都可能出售盒Ⅲ,盒内随机预装 1~12 只 0.03 规格。'
    probability: '盒内只数 1~12 均匀随机'
  - source: '拾荒混装包'
    detail: '混装包的非保底件有 30% 是完整避孕套,完整套按 1/4/9 的权重抽三型,0.03 是权重最高的一档。'
    probability: '每个非保底件 30%×9/14,约 19.3%'
related:
  - 'box_condom_003'
  - 'condom_001'
  - 'condom_002'
  - 'used_condom_003'
notes: '价格 6,是三款里最便宜的(据 物品标签价格.csv 第 8 行);超厚款,盒Ⅲ在商人货架上与盒Ⅱ同样常见。'
---
