---
item_id: 'condom_001'
mod: probably_adult_goods
title: ''
usage:
  - type: 'drag-target'
    text: '拖进避孕套盒Ⅰ型才能收纳:盒子只有 4×3 的内格、最多装 12 只,且只接受 0.01 规格,其它厚度会被拒绝。'
    source: '据 ContainerFactory.cs:68-92(准入判定在第 92 行)'
  - type: 'sell'
    text: '带成人用品与奢侈品类型,可以摆在柜台卖给成人用品买家;放进展示柜时,里面成人用品的总值还会决定来哪一档买家。'
    source: '据 ItemRegistry.cs:92-107、ShowcaseClients.cs:301-318'
  - type: 'value'
    text: '装进盒子后按容器价值规则加价,盒子的总价随里面避孕套的数量上涨,整盒卖出比散卖更值钱。'
    source: '据 ContainerFactory.cs:93、物品标签价格.csv 第 6 行(散装售价)与第 2 行(空盒价,装入后按内容加价)'
sources:
  - source: '拾荒混装包'
    detail: '拾到的使用过的避孕套会展开成 1~8 件的混装包,非保底件有 30% 是完整避孕套,完整套再按 1/4/9 的权重抽三型。'
    probability: '每个非保底件 30%×1/14,约 2.1%'
  - source: '避孕套盒Ⅰ型'
    detail: '盒Ⅰ只装 0.01 规格,预装逻辑按 1~12 只随机填充;但商人进货池显式排除了盒Ⅰ与散装避孕套,源码里也没找到调用该预装逻辑的上架路径,稳定来源待确认。'
related:
  - 'box_condom_001'
  - 'condom_002'
  - 'condom_003'
  - 'used_condom_001'
notes: '价格 50,是三款避孕套里唯一的奢侈品(据 物品标签价格.csv 第 6 行);盒Ⅰ的进货路径未确认,实际更常见于拾荒混装包。'
---
