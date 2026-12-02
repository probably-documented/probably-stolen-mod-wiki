---
item_id: 'te_tobacco_seed'
mod: 'tobacco_expansion'
usage:
  - type: 'process'
    text: '放进原版水培机的种子槽, 另配一节有电的电池和装水的容器, 过夜推进生长；生长进度 16, 每次结算用水 120 mL, 适宜矿物质浓度 0.75–2.25%。'
    source: '据 Localization/zh.csv:442、455-457;TobaccoHydroponics.cs:34'
  - type: 'process'
    text: '也能丢进前置 mod 的种子孵化器原料区, 装好有电的电池过夜出 1 片普通烟叶；每台每晚默认 2 份, 初、中、高级酿酒证书提到 5、7、18 份, 当晚有产出则整台耗 12 电。'
    source: '据 CompanionIncubator.cs:18;Localization/zh.csv:2'
  - type: 'learn'
    text: '商店卖的每颗种子当场抽两个基因: 一正一负 60%、双正 20%、双负 20%；固有基因固定是复杂基因组Ⅱ与不育Ⅹ, 抽到的正负基因直接写进种子。'
    source: '据 TobaccoSeedStrains.cs:322-371、436-448;TobaccoShop.cs:326-329;Localization/zh.csv:463-467'
  - type: 'process'
    text: '拿到首张酿酒证书（代码读 certificate_issued_1 这个标记）后初始不育解除、植株开始返种: 非多年生每轮返 1 颗, 子种继承双亲基因且热度清零。'
    source: '据 TobaccoHydroponics.cs:12-22、143-146;Localization/zh.csv:468'
sources:
  - source: '辰子香烟商店'
    detail: '按外环区声望上架: 基础 4 颗, 声望每 20 点加 1 颗（最多加 10）, 负声望每 20 点减 2 颗（最多减 4）。(据 TobaccoShopLayout.cs:197-218;OuterTobaccoReputation.cs:40)'
  - source: '水培返种'
    detail: '解锁繁育后, 收成时除了烟叶还会返 1 颗种子并留在水培机里继续长；多年生植株走的是另一条路, 进不了返种。(据 TobaccoHydroponics.cs:143-146;Localization/zh.csv:468)'
related:
  - 'te_tobacco_leaf'
  - 'be_incubator'
  - 'be_basic_cert'
  - 'be_mid_cert'
  - 'te_tobacco_hydroponic_guide'
notes: '价格 20, 占 1×2 格, 品类 SEED；货架上每颗种子单独抽基因, 同一天摆出来的几颗不一定相同；水培手册的书页写「中级酿酒证书」解除不育, 代码读的是首张证书的标记, 以代码为准。(据 ItemDefinitions.cs:9;TobaccoShop.cs:326-329;TobaccoHydroponics.cs:18;Localization/zh.csv:468)'
---
