---
item_id: 'be_sugarcane_fruit_small'
mod: 'brewing_expansion'
usage:
  - type: 'eat'
    text: '可以直接吃, 卡路里是整段甘蔗的一半, 共 50'
    source: '据 BrewingHydroponics.cs:53,273-284,236-256'
  - type: 'sell'
    text: '基础价 15, 正好是普通甘蔗的一半, 自带顾客收购特性, 能摆进柜台卖给客人'
    source: '据 BrewingHydroponics.cs:263,267'
  - type: 'limit'
    text: '不能酿酒也不能压原浆: 它只带 FOOD 品类, 不在酿酒果实表里, 浓缩器同样不收, 想吃只能吃'
    source: '据 BrewingHydroponics.cs:259-270;BrewingFruits.cs:39-60,72-83'
sources:
  - source: '水培收获'
    detail: '水培收获时按植株健康把这一轮的份额拆开, 健康不够好的那几段掉成迷你甘蔗; 孵化器只产整段, 这一档只有水培有（据 BrewingHydroponics.cs:316-333）'
related:
  - 'be_sugarcane_fruit'
  - 'be_sugarcane_fruit_huge'
  - 'be_sugarcane_seed'
  - 'be_brewing_hydroponic_guide'
notes: '价格 15, 占 1×1 格; 甘蔗属第 1 档(凡间)水培, 单轮基础产量 4, 差下来的份额都落到这一档。(据 BrewingHydroponics.cs:53,64-70,263,266)'
---
