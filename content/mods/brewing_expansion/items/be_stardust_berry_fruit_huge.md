---
item_id: 'be_stardust_berry_fruit_huge'
mod: 'brewing_expansion'
usage:
  - type: 'process'
    text: '放进原浆浓缩器的巨大果实区, 一颗就换一份星尘莓原浆(普通果要凑四颗); 它的品质分按普通果的四倍计入原浆(负分只按 0 算)'
    source: '据 PulpConcentrator.cs:293-300,333-336;GiantBrewingFruit.cs:9'
  - type: 'eat'
    text: '可以直接吃, 卡路里是普通星尘莓的 2.5 倍, 共 175'
    source: '据 GiantBrewingFruit.cs:55;BrewingHydroponics.cs:61,236-256'
  - type: 'sell'
    text: '基础价 1280, 正好是普通星尘莓的四倍, 自带顾客收购特性'
    source: '据 GiantBrewingFruit.cs:36,44'
  - type: 'limit'
    text: '不能直接下酒瓶: 它只带 FOOD 与品质分, 没有酿酒原料标签, 想用它酿酒得先压成原浆'
    source: '据 GiantBrewingFruit.cs:35-45;BrewingFruits.cs:72-83'
sources:
  - source: '水培收获'
    detail: '只有水培才出: 每颗果实先看健康, 健康 ≥96 时按概率换掉一份正常果变成巨大星尘莓, 健康满 100 抽 40%, 96 到 99 抽 20%（据 BrewingHydroponics.cs:325-329）'
    probability: '健康 100 时 40%, 96 到 99 时 20%'
related:
  - 'be_stardust_berry_fruit'
  - 'be_stardust_berry_fruit_small'
  - 'be_stardust_berry_seed'
  - 'be_brewing_fruit_pulp'
  - 'be_fruit_pulp_concentrator'
notes: '价格 1280, 占 3×3 格; 与巨大虚空李并列最贵的巨大果, 巨大果只有浓缩器的巨大果实区收。(据 GiantBrewingFruit.cs:36,39;PulpConcentrator.cs:295-307)'
---
