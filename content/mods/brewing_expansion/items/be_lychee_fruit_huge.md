---
item_id: 'be_lychee_fruit_huge'
mod: 'brewing_expansion'
usage:
  - type: 'process'
    text: '放进原浆浓缩器的巨大果实区, 单独一颗就换一份荔枝原浆(普通果要凑四颗); 它的品质分先按单颗读, 再乘四折算进原浆, −1 分记 0, −2 分记 −1'
    source: '据 PulpConcentrator.cs:293-300,325-340;GiantBrewingFruit.cs:9'
  - type: 'eat'
    text: '可以直接吃, 卡路里是普通荔枝的 2.5 倍, 共 200, 目前果实里最高的一档'
    source: '据 GiantBrewingFruit.cs:55;BrewingHydroponics.cs:55,236-256'
  - type: 'sell'
    text: '基础价 240, 正好是普通荔枝的四倍, 自带顾客收购特性'
    source: '据 GiantBrewingFruit.cs:36,44'
  - type: 'limit'
    text: '不能直接下酒瓶: 它只带 FOOD 品类与品质分, 没有酿酒原料标签, 想拿它酿酒得先压成原浆'
    source: '据 GiantBrewingFruit.cs:33-45;BrewingFruits.cs:72-83'
sources:
  - source: '水培收获'
    detail: '只有水培才出: 每轮先看植株健康, ≥96 时按概率把这一轮的一份正常果换成巨大荔枝, 健康满 100 抽 40%, 96 到 99 抽 20%（据 BrewingHydroponics.cs:325-329）'
    probability: '健康 100 时 40%, 96 到 99 时 20%'
related:
  - 'be_lychee_fruit'
  - 'be_lychee_fruit_small'
  - 'be_lychee_seed'
  - 'be_fruit_pulp_concentrator'
  - 'be_brewing_fruit_pulp'
notes: '价格 240, 占 3×3 格; 巨大果实区只收这一件, 且必须单独放一件。(据 GiantBrewingFruit.cs:36,39;PulpConcentrator.cs:295-307)'
---
