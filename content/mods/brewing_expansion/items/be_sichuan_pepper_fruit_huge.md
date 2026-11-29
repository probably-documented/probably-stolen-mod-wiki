---
item_id: 'be_sichuan_pepper_fruit_huge'
mod: 'brewing_expansion'
usage:
  - type: 'process'
    text: '放进原浆浓缩器的巨大果实区, 一把就换一份花椒原浆(普通果要凑四颗); 品质分按普通果的四倍计入原浆, 负分只按 0 算'
    source: '据 PulpConcentrator.cs:288-300,333-336;GiantBrewingFruit.cs:9'
  - type: 'eat'
    text: '可以直接吃, 卡路里是普通花椒的 2.5 倍, 共 75'
    source: '据 GiantBrewingFruit.cs:55;BrewingHydroponics.cs:50,236-256'
  - type: 'sell'
    text: '基础价 120, 正好是普通花椒的四倍, 自带顾客收购特性'
    source: '据 GiantBrewingFruit.cs:36,44'
  - type: 'limit'
    text: '不能直接下酒瓶: 它只带 FOOD 与果实品质分, 没有酿酒原料标签, 酿酒前必须先压成原浆'
    source: '据 GiantBrewingFruit.cs:35-45;BrewingFruits.cs:72-83'
sources:
  - source: '水培收获'
    detail: '只有水培才出: 每轮收成先看健康, 健康 ≥96 时把一份正常果换成巨大花椒, 健康满 100 抽 40%, 96 到 99 抽 20%（据 BrewingHydroponics.cs:325-329）'
    probability: '健康 100 时 40%, 96 到 99 时 20%, 每轮最多 1 颗'
related:
  - 'be_sichuan_pepper_fruit'
  - 'be_sichuan_pepper_fruit_small'
  - 'be_sichuan_pepper_seed'
  - 'be_brewing_fruit_pulp'
  - 'be_fruit_pulp_concentrator'
notes: '价格 120, 占 3×3 格; 巨大果只有浓缩器的巨大果实区收, 空酒瓶也不认它。(据 GiantBrewingFruit.cs:36,39;PulpConcentrator.cs:288-307)'
---
