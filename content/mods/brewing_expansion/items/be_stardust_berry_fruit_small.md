---
item_id: 'be_stardust_berry_fruit_small'
mod: 'brewing_expansion'
usage:
  - type: 'eat'
    text: '可以直接吃, 卡路里是普通星尘莓的一半, 共 35'
    source: '据 BrewingHydroponics.cs:273-283,236-256'
  - type: 'sell'
    text: '基础价 160, 正好是普通星尘莓的一半, 自带顾客收购特性'
    source: '据 BrewingHydroponics.cs:263,267'
  - type: 'limit'
    text: '不能酿酒也不能压原浆: 它只带 FOOD 品类, 没有酿酒原料标签, 不在酿酒果实表里, 浓缩器同样不收'
    source: '据 BrewingHydroponics.cs:259-270;BrewingFruits.cs:39-60,72-83'
sources:
  - source: '水培收获'
    detail: '水培收获时按植株健康把这一轮的份额拆开, 健康不够好的那部分变成迷你星尘莓; 它只从水培出, 孵化器只产正常果（据 BrewingHydroponics.cs:316-333）'
related:
  - 'be_stardust_berry_fruit'
  - 'be_stardust_berry_fruit_huge'
  - 'be_stardust_berry_seed'
  - 'be_brewing_hydroponic_guide'
notes: '价格 160, 占 1×1 格; 与迷你虚空李并列最贵的迷你果, 只因母果本身最贵。(据 BrewingHydroponics.cs:263,266;316-333)'
---
