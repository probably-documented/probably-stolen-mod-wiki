---
item_id: 'be_yellow_grape_fruit_huge'
mod: 'brewing_expansion'
usage:
  - type: 'process'
    text: '放进原浆浓缩器的巨大果实区, 一颗就换一份黄葡萄原浆(普通果要凑四颗); 它带进来的品质分按普通果的四倍计入原浆总分'
    source: '据 PulpConcentrator.cs:287-300,324-336;GiantBrewingFruit.cs:9'
  - type: 'eat'
    text: '可以直接吃, 卡路里是普通黄葡萄的 2.5 倍, 共 175'
    source: '据 GiantBrewingFruit.cs:55;BrewingHydroponics.cs:52,236-256'
  - type: 'sell'
    text: '基础价 120, 正好是普通黄葡萄的四倍, 自带顾客收购特性'
    source: '据 GiantBrewingFruit.cs:36,44'
  - type: 'limit'
    text: '不能直接下酒瓶: 它只带 FOOD 和品质分, 没有酿酒原料标签, 也不在酿酒果实表里, 想用它酿酒得先压成原浆'
    source: '据 GiantBrewingFruit.cs:35-45;BrewingFruits.cs:72-83'
sources:
  - source: '水培收获'
    detail: '只有水培才出: 每颗果实先看植株健康, 健康 ≥96 时按概率把一份正常果换成巨大黄葡萄, 健康满 100 抽 40%, 96 到 99 抽 20%（据 BrewingHydroponics.cs:325-329）'
    probability: '健康 100 时 40%, 96 到 99 时 20%'
related:
  - 'be_yellow_grape_fruit'
  - 'be_yellow_grape_fruit_small'
  - 'be_yellow_grape_seed'
  - 'be_brewing_fruit_pulp'
  - 'be_fruit_pulp_concentrator'
notes: '价格 120, 占 3×3 格; 巨大果只有浓缩器的巨大果实区收, 普通果实区只认四颗同种普通果。(据 GiantBrewingFruit.cs:36,39;PulpConcentrator.cs:281-300)'
---
