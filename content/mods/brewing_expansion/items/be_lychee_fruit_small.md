---
item_id: 'be_lychee_fruit_small'
mod: 'brewing_expansion'
usage:
  - type: 'eat'
    text: '可以直接吃, 卡路里是普通荔枝的一半, 共 40'
    source: '据 BrewingHydroponics.cs:281,236-256'
  - type: 'sell'
    text: '基础价 30, 正好是普通荔枝的一半, 自带顾客收购特性'
    source: '据 BrewingHydroponics.cs:263,267'
  - type: 'limit'
    text: '不能酿酒也不能压原浆: 它只带 FOOD 品类, 不在酿酒果实表里, 浓缩器的普通区与巨大果实区都不收'
    source: '据 BrewingHydroponics.cs:259-270;BrewingFruits.cs:39-60,72-83'
sources:
  - source: '水培收获'
    detail: '水培收获时按植株健康拆分这一轮的份额, 健康不够好的那部分变成迷你荔枝; 孵化器只产正常果, 这一档只能靠水培（据 BrewingHydroponics.cs:316-333;SeedIncubator.cs:209-230）'
related:
  - 'be_lychee_fruit'
  - 'be_lychee_fruit_huge'
  - 'be_lychee_seed'
  - 'be_brewing_hydroponic_guide'
notes: '价格 30, 占 1×1 格; 只有水培收成里才有这一档, 拿来吃或卖都行。(据 BrewingHydroponics.cs:263,266,316-333)'
---
