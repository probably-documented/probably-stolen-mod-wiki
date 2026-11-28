---
item_id: 'box_condom_001'
mod: probably_adult_goods
title: ''
usage:
  - type: 'drag-target'
    text: '拖进避孕套盒Ⅰ型才能收纳:盒子只有 4×3 的内格、最多 12 只,只接受 0.01 规格,其它厚度会被拒绝。'
    source: '据 ContainerFactory.cs:68-92(准入判定在第 92 行)、7-11'
  - type: 'sell'
    text: '带成人用品与奢侈品类型,空盒基础价 100;装进避孕套后按容器价值规则加价,整盒卖出比散卖更值钱。'
    source: '据 ContainerFactory.cs:80-93、ItemSheet.cs 的类型表、物品标签价格.csv 第 2 行'
sources:
  - source: '预装满盒(路径待确认)'
    detail: '带 condom_box 生成标记的条目会得到一个预装 12 只 0.01 的盒Ⅰ;但商人进货池显式排除盒Ⅰ与散装避孕套,源码里也没找到触发该预装的路径,稳定来源待确认。'
    probability: '不进商人池(据 ItemCatalog.cs:207、275-282)'
related:
  - 'condom_001'
  - 'box_condom_002'
  - 'box_condom_003'
  - 'condom_002'
notes: '价格 100、3×2,是三款避孕套盒里唯一的奢侈品(据 ContainerFactory.cs:31、物品标签价格.csv 第 2 行)。与 condom_001 词条的结论一致:实际更常见于拾荒混装包里的散装 0.01。'
---
