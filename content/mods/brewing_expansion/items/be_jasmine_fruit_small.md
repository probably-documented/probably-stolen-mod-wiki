---
item_id: 'be_jasmine_fruit_small'
mod: 'brewing_expansion'
usage:
  - type: 'eat'
    text: '可以直接吃, 卡路里是普通茉莉花的一半, 共 10'
    source: '据 BrewingHydroponics.cs:281,236-256'
  - type: 'sell'
    text: '基础价 30, 正好是普通茉莉花的一半, 自带顾客收购特性'
    source: '据 BrewingHydroponics.cs:263,267'
  - type: 'limit'
    text: '不能酿酒也不能压原浆: 它没有酿酒原料标签, 不在酿酒果实表里, 浓缩器的普通区与巨大果实区都不收'
    source: '据 BrewingHydroponics.cs:259-270;BrewingFruits.cs:39-60,72-83'
sources:
  - source: '水培收获'
    detail: '水培收获时按植株健康拆分这一轮的份额, 健康不够好的那部分变成迷你茉莉; 它只从水培出, 孵化器只产正常果（据 BrewingHydroponics.cs:316-333;SeedIncubator.cs:209-230）'
related:
  - 'be_jasmine_fruit'
  - 'be_jasmine_fruit_huge'
  - 'be_jasmine_seed'
  - 'be_brewing_hydroponic_guide'
notes: '价格 30, 占 1×1 格; 只有水培收成里才有这一档。(据 BrewingHydroponics.cs:263,266,316-333)'
---
