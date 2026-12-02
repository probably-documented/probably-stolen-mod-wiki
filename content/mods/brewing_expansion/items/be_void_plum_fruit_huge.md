---
item_id: 'be_void_plum_fruit_huge'
mod: 'brewing_expansion'
usage:
  - type: 'process'
    text: '放进原浆浓缩器的巨大果实区, 一颗就换一份虚空李原浆(普通果要凑四颗); 它带进来的品质分按普通果的四倍计入原浆总分'
    source: '据 PulpConcentrator.cs:287-336;GiantBrewingFruit.cs:9'
  - type: 'eat'
    text: '可以直接吃, 卡路里是普通虚空李的 2.5 倍, 共 200'
    source: '据 GiantBrewingFruit.cs:55;BrewingHydroponics.cs:60,236-256'
  - type: 'sell'
    text: '基础价 1280, 正好是普通虚空李的四倍, 自带顾客收购特性'
    source: '据 GiantBrewingFruit.cs:36,44'
  - type: 'limit'
    text: '不能直接下酒瓶: 它只带 FOOD 与果实品质分, 没有酿酒原料标签, 想拿它酿酒得先压成原浆'
    source: '据 GiantBrewingFruit.cs:35-45;BrewingFruits.cs:72-83'
sources:
  - source: '水培收获'
    detail: '只有水培才出: 每颗果实先看健康, 健康 ≥96 时按概率把一份正常果换成巨大虚空李, 健康满 100 抽 40%, 96 到 99 抽 20%（据 BrewingHydroponics.cs:325-329）'
    probability: '健康 100 时 40%, 96 到 99 时 20%'
related:
  - 'be_void_plum_fruit'
  - 'be_void_plum_fruit_small'
  - 'be_void_plum_seed'
  - 'be_brewing_fruit_pulp'
  - 'be_fruit_pulp_concentrator'
notes: '价格 1280, 占 3×3 格; 巨大果只有浓缩器的巨大果实区收; 虚空李在第 4 档水培单轮只出 2 份果, 巨大档还得健康 ≥96 才抽得到。(据 GiantBrewingFruit.cs:36,39;PulpConcentrator.cs:295-307;BrewingHydroponics.cs:69,325)'
---
