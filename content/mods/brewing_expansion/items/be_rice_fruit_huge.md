---
item_id: 'be_rice_fruit_huge'
mod: 'brewing_expansion'
usage:
  - type: 'process'
    text: '放进原浆浓缩器的巨大果实区, 一颗就换一份水稻原浆(普通果要四颗); 它的品质分按普通果的四倍计入原浆, 负分只按 0 算'
    source: '据 PulpConcentrator.cs:286-300,324-336;GiantBrewingFruit.cs:9'
  - type: 'eat'
    text: '可以直接吃, 卡路里是普通水稻的 2.5 倍, 共 450'
    source: '据 GiantBrewingFruit.cs:55;BrewingHydroponics.cs:47,236-256'
  - type: 'sell'
    text: '基础价 120, 正好是普通水稻的四倍, 自带顾客收购特性'
    source: '据 GiantBrewingFruit.cs:36,44'
  - type: 'limit'
    text: '不能直接下酒瓶: 它只带 FOOD 与品质分, 没有酿酒原料标签, 想拿它酿酒得先压成原浆'
    source: '据 GiantBrewingFruit.cs:31-45;BrewingFruits.cs:72-83'
sources:
  - source: '水培收获'
    detail: '只有水培才出: 收获时先看健康, 每份果实健康 ≥96 时按概率换掉一份正常果变成巨大水稻, 健康满 100 抽 40%, 96 到 99 抽 20%（据 BrewingHydroponics.cs:325-329）'
    probability: '健康 100 时 40%, 96 到 99 时 20%'
related:
  - 'be_rice_fruit'
  - 'be_rice_fruit_small'
  - 'be_rice_seed'
  - 'be_brewing_fruit_pulp'
  - 'be_fruit_pulp_concentrator'
  - 'be_rice_wine'
notes: '价格 120, 占 3×3 格; 只有水培会出巨大果, 也只有浓缩器的巨大果实区收它。(据 GiantBrewingFruit.cs:36,39;PulpConcentrator.cs:286-307;BrewingHydroponics.cs:325-329)'
---
