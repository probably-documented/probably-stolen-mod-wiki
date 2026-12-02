---
item_id: 'be_sichuan_pepper_fruit'
mod: 'brewing_expansion'
usage:
  - type: 'eat'
    text: '可以直接吃, 一把 30 卡路里; 在凡间档九种果实里属中等偏低, 苦艾 20、柠檬 40、黄葡萄 70、甘蔗 100, 水稻 180、小麦 160'
    source: '据 BrewingFruits.cs:45,104;BrewingHydroponics.cs:50,236-256'
  - type: 'craft'
    text: '酿酒原料: 两颗花椒放进空酒瓶, 加酵母和 750 毫升水发酵就是花椒酒(基础价 115); 配辣椒出赤麻渡、配水稻出英雄、配杨梅出猩红马戏团, 配对不分先后'
    source: '据 BarrelWine.cs:177-180,185-188,225-226,259-262'
  - type: 'process'
    text: '压原浆: 四颗花椒一起放进原浆浓缩器的普通果实区, 出一份花椒原浆; 一份 4 次用量, 品质分按每颗的果实得分累计, 负分只按 0 算'
    source: '据 PulpConcentrator.cs:288-300,333-336;FruitPulp.cs:9'
  - type: 'sell'
    text: '基础价 30, 自带顾客收购特性, 可以摆进柜台卖给客人'
    source: '据 BrewingFruits.cs:45,95'
sources:
  - source: '种子孵化器'
    detail: '一颗花椒种子过夜产 1 把花椒, 并单独抽品质分; 无证书时每夜最多处理 2 颗, 初级证书 5 颗, 整台每晚耗 12 kJ（据 IncubatorRecipes.cs:47-51;SeedIncubator.cs:14,191,228-230;IncubatorFruitQuality.cs:7-16）'
  - source: '水培收获'
    detail: '花椒是第 1 档作物, 单轮基础产量 4、耗水 120、养分 150(范围 75)、矿物质 50; 收获时按植株健康把份额拆成正常果与迷你花椒, 健康 ≥96 时每份另有概率换成巨大花椒（据 BrewingHydroponics.cs:50,64-70,124-128,316-333）'
related:
  - 'be_sichuan_pepper_fruit_huge'
  - 'be_sichuan_pepper_fruit_small'
  - 'be_sichuan_pepper_seed'
  - 'be_sichuan_pepper_wine'
  - 'be_brewing_fruit_pulp'
notes: '价格 30, 占 2×2 格; 品质分记 -1／1／2, 会带进成酒加分; 果实档位是凡间, 也是九种凡间种子之一。(据 BrewingFruits.cs:45,92,94)'
---
