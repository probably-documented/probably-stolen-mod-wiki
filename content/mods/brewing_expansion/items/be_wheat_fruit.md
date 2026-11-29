---
item_id: 'be_wheat_fruit'
mod: 'brewing_expansion'
usage:
  - type: 'eat'
    text: '可以直接吃, 每颗 160 卡路里'
    source: '据 BrewingFruits.cs:104;BrewingHydroponics.cs:48,236-256'
  - type: 'craft'
    text: '作酿酒原料: 空酒瓶里放两颗小麦、酵母和 750 毫升水发酵; 两颗同种出啤酒(基础价 115), 与水稻、甘蔗、黄葡萄、苦艾草、青提、茉莉、杨梅、星尘莓各有一款合酿, 配对不分先后'
    source: '据 BarrelWine.cs:157-183,221-222,255-325,371-373;BrewingBarrel.cs:444'
  - type: 'process'
    text: '压原浆: 四颗小麦一起放进原浆浓缩器的普通果实区, 出一份小麦原浆; 一份原浆有 4 次用量, 酿酒时每瓶各取 1 次'
    source: '据 PulpConcentrator.cs:288-300,333-336;FruitPulp.cs:9'
  - type: 'sell'
    text: '基础价 30, 自带顾客收购特性, 可以摆进柜台卖给客人'
    source: '据 BrewingFruits.cs:43,95'
sources:
  - source: '种子孵化器'
    detail: '一颗小麦种子过夜产 1 颗小麦; 品质分按持有证书抽, 无证书为 −1／1／2 分各 30%／50%／20%, 初级证书各 10%／60%／30%（据 IncubatorRecipes.cs:47-51;SeedIncubator.cs:191,228-230;IncubatorFruitQuality.cs:6-16）'
  - source: '水培收获'
    detail: '小麦是第 1 档作物, 单轮基础产量 4, 收获时按植株健康把份额拆成正常果与小果, 健康 ≥96 时每颗另有概率换成巨大小麦（据 BrewingHydroponics.cs:48,316-333）'
related:
  - 'be_wheat_seed'
  - 'be_wheat_fruit_huge'
  - 'be_wheat_fruit_small'
  - 'be_wheat_wine'
  - 'be_rice_fruit'
notes: '价格 30, 占 2×2 格; 品质分记 −1／1／2, 会带进成酒加分。(据 BrewingFruits.cs:43,92,94)'
---
