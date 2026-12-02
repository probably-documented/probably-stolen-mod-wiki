---
item_id: 'be_wormwood_fruit_small'
mod: 'brewing_expansion'
usage:
  - type: 'eat'
    text: '可以直接吃, 卡路里是普通苦艾草的一半, 共 10'
    source: '据 BrewingHydroponics.cs:273-283,236-256'
  - type: 'sell'
    text: '基础价 15, 正好是普通苦艾草的一半, 自带顾客收购特性'
    source: '据 BrewingHydroponics.cs:263,267'
  - type: 'limit'
    text: '不能酿酒也不能压原浆: 它只带 FOOD 品类, 没有酿酒原料标签, 不在可浓缩果实表里, 浓缩器和空瓶都不收'
    source: '据 BrewingHydroponics.cs:259-270;BrewingFruits.cs:39-83'
sources:
  - source: '水培收获'
    detail: '水培收成时按植株健康把这一轮的份额拆开, 健康不够好的那部分变成迷你苦艾草; 孵化器只产正常果, 这一档只有水培才有（据 BrewingHydroponics.cs:316-333）'
related:
  - 'be_wormwood_fruit'
  - 'be_wormwood_fruit_huge'
  - 'be_wormwood_seed'
  - 'be_brewing_hydroponic_guide'
notes: '价格 15, 占 1×1 格; 只有水培收成里才有这一档, 除出售与 10 点卡路里外没有别的用途。(据 BrewingHydroponics.cs:263,266,281,316-333)'
---
