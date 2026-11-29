---
item_id: 'be_sichuan_pepper_fruit_small'
mod: 'brewing_expansion'
usage:
  - type: 'eat'
    text: '可以直接吃, 卡路里是普通花椒的一半, 共 15; 一口的量, 麻劲一点没打折扣'
    source: '据 BrewingHydroponics.cs:273-283,236-256'
  - type: 'sell'
    text: '基础价 15, 正好是普通花椒的一半; 同样自带顾客收购特性, 能摆进柜台'
    source: '据 BrewingHydroponics.cs:263,267'
  - type: 'limit'
    text: '不能酿酒也不能压原浆: 它只带 FOOD 品类, 没有酿酒原料标签, 不在酿酒果实表里, 浓缩器也不收'
    source: '据 BrewingHydroponics.cs:259-270;BrewingFruits.cs:39-60,72-83'
sources:
  - source: '水培收获'
    detail: '水培收获时按植株健康把这一轮的份额拆开, 健康不够好的那部分变成迷你花椒; 它只从水培出, 孵化器只产正常果（据 BrewingHydroponics.cs:316-333）'
related:
  - 'be_sichuan_pepper_fruit'
  - 'be_sichuan_pepper_fruit_huge'
  - 'be_sichuan_pepper_seed'
  - 'be_brewing_hydroponic_guide'
notes: '价格 15, 占 1×1 格; 只有水培收成里才有这一档, 孵化器与盲盒都不出。(据 BrewingHydroponics.cs:263,266,316-333)'
---
