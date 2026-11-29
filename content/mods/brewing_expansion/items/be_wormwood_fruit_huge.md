---
item_id: 'be_wormwood_fruit_huge'
mod: 'brewing_expansion'
usage:
  - type: 'process'
    text: '放进原浆浓缩器的巨大果实区, 一颗就换一份苦艾草原浆(普通果要凑四株); 它这一颗的品质分按四倍计入原浆'
    source: '据 PulpConcentrator.cs:285-302,325-336;GiantBrewingFruit.cs:9'
  - type: 'eat'
    text: '可以直接吃, 卡路里是普通苦艾草的 2.5 倍, 共 50'
    source: '据 GiantBrewingFruit.cs:55;BrewingHydroponics.cs:49,236-256'
  - type: 'sell'
    text: '基础价 120, 正好是普通苦艾草的四倍, 自带顾客收购特性'
    source: '据 GiantBrewingFruit.cs:36,44'
  - type: 'limit'
    text: '不能直接下酒瓶: 它只带 FOOD 品类和品质分, 没有酿酒原料标签, 空瓶不认它; 想要它的味道得先压成原浆'
    source: '据 GiantBrewingFruit.cs:35-45;BrewingFruits.cs:72-83'
sources:
  - source: '水培收获'
    detail: '只有水培才出: 单轮产量里先看健康, 健康 ≥96 时按概率把一份正常果换成巨大苦艾草, 满 100 抽 40%, 96 到 99 抽 20%, 每轮最多 1 颗（据 BrewingHydroponics.cs:324-329）'
    probability: '健康 100 时 40%, 96 到 99 时 20%'
related:
  - 'be_wormwood_fruit'
  - 'be_wormwood_fruit_small'
  - 'be_wormwood_seed'
  - 'be_brewing_fruit_pulp'
  - 'be_fruit_pulp_concentrator'
  - 'be_wormwood_wine'
notes: '价格 120, 占 3×3 格; 巨大果只有原浆浓缩器的巨大果实区收, 进不了酒瓶。(据 GiantBrewingFruit.cs:36,39;PulpConcentrator.cs:288-296)'
---
