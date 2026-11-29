---
item_id: 'be_osmanthus_fruit_huge'
mod: 'brewing_expansion'
usage:
  - type: 'process'
    text: '放进原浆浓缩器的巨大果实区, 一颗就换一份桂花原浆(普通果要凑四颗); 它固定记 2 品质分, 浓缩时再乘 4, 相当于一份 8 分的原浆'
    source: '据 PulpConcentrator.cs:287-300,324-333;GiantBrewingFruit.cs:40-45'
  - type: 'eat'
    text: '可以直接吃, 卡路里是普通桂花的 2.5 倍, 共 50'
    source: '据 GiantBrewingFruit.cs:55;BrewingHydroponics.cs:58,236-256'
  - type: 'sell'
    text: '基础价 520, 正好是普通桂花(130)的四倍, 自带顾客收购特性'
    source: '据 GiantBrewingFruit.cs:36,44'
  - type: 'limit'
    text: '不能直接下酒瓶: 它只带 FOOD 与固定品质分, 没有酿酒原料标签, 想拿它酿酒得先压成原浆'
    source: '据 GiantBrewingFruit.cs:35-45;BrewingFruits.cs:72-83'
sources:
  - source: '水培收获'
    detail: '只有水培才出: 收获时每颗果实先看健康, ≥96 时按概率换掉一份正常果变成巨大桂花, 健康满 100 抽 40%, 96 到 99 抽 20%（据 BrewingHydroponics.cs:325-329）'
    probability: '健康 100 时 40%, 96 到 99 时 20%'
related:
  - 'be_osmanthus_fruit'
  - 'be_osmanthus_fruit_small'
  - 'be_osmanthus_seed'
  - 'be_brewing_fruit_pulp'
  - 'be_fruit_pulp_concentrator'
notes: '价格 520, 占 3×3 格; 品质分固定 2, 进浓缩器按 4 倍算; 这一档只有浓缩器的巨大果实区收。(据 GiantBrewingFruit.cs:36-45;PulpConcentrator.cs:295-307)'
---
