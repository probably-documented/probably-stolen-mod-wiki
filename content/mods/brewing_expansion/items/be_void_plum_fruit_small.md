---
item_id: 'be_void_plum_fruit_small'
mod: 'brewing_expansion'
usage:
  - type: 'eat'
    text: '可以直接吃, 卡路里是普通虚空李的一半, 共 40'
    source: '据 BrewingHydroponics.cs:281,236-256'
  - type: 'sell'
    text: '基础价 160, 正好是普通虚空李的一半, 自带顾客收购特性, 可以摆进柜台卖给客人'
    source: '据 BrewingHydroponics.cs:263,267'
  - type: 'limit'
    text: '不能酿酒也不能压原浆: 它只带 FOOD 品类, 没有酿酒原料标签, 不在酿酒果实表里, 浓缩器同样不收; 只能出售, 或按物品说明当饲料用于卡路里养殖'
    source: '据 BrewingHydroponics.cs:259-270;BrewingFruits.cs:39-60,72-83;Localization/zh.csv:589'
sources:
  - source: '水培收获'
    detail: '水培收获时按植株健康把这一轮的份额拆开, 健康不够好的那部分变成迷你虚空李; 孵化器只产正常果, 迷你档只有水培才有（据 BrewingHydroponics.cs:316-333）'
related:
  - 'be_void_plum_fruit'
  - 'be_void_plum_fruit_huge'
  - 'be_void_plum_seed'
  - 'be_brewing_hydroponic_guide'
notes: '价格 160, 占 1×1 格; 只有水培收成里才有这一档, 与迷你星尘莓并列最贵的迷你果, 只因母果本身最贵。(据 BrewingHydroponics.cs:263,266,316-333)'
---
