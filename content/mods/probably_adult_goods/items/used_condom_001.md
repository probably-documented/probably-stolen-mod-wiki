---
item_id: 'used_condom_001'
mod: probably_adult_goods
title: ''
usage:
  - type: 'sell'
    text: '只带垃圾类型,没有成人用品类型,只能作为垃圾上架或丢弃;成人用品买家不会收购它。'
    source: '据 ItemRegistry.cs:110-119、ShowcaseClients.cs:301(买家只买 ADULT_PRODUCT)'
  - type: 'restriction'
    text: '没有避孕套标签,任何避孕套盒都不接收,无法装回盒里重新出售。'
    source: '据 ContainerFactory.cs:92、ItemRegistry.cs:110-119'
sources:
  - source: '拾荒混装包'
    detail: '混装包 1~8 件里至少一件必定是用过的避孕套,用过的三型按 1/4/6 的权重抽取;其余非保底件有 70% 也走用过的分支。'
    probability: '用过的分支内 1/11,约 9.1%'
  - source: '拾荒掉落表'
    detail: '垃圾场普通表权重 3.5、家居表权重 2.5、垃圾场分组权重 5,都随模组设置里的拾取概率倍率缩放。'
    probability: '权重 3.5 / 2.5 / 5(随倍率缩放)'
related:
  - 'condom_001'
  - 'used_condom_002'
  - 'used_condom_003'
  - 'box_condom_001'
notes: '价格 5,是三款使用过的避孕套里最贵的(据 物品标签价格.csv 第 9 行);同系列里出现概率最低。'
---
