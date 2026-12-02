---
item_id: 'be_forgotten_xiaowo_wine'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '开收藏酒盲盒时等概率抽到: 12 款收藏酒里的一瓶, 盒子里只装 1 瓶, 抽到哪款全看运气'
    source: '据 RemainingConsumables.cs:14-16,165-186;RemainingItems.cs:73-84'
  - type: 'process'
    text: '摆进流年酒柜会照常陈化, 每陈化 1 天价值 +3; 收藏酒不参与发酵, 只按成品酒结算陈化'
    source: '据 FormalCollectorAgeEligibility.cs:8-17;LiunianWineAge.cs:15,33'
  - type: 'sell'
    text: '基础价 521, 带 LUXURY_ITEM 类型, 卖给顾客时按这个价累计酿酒证书进度'
    source: '据 RemainingItems.cs:84,152,241-249;NiniCertificates.cs:15-34'
  - type: 'limit'
    text: '不在配方表里: 空瓶里凑什么果实都酿不出它, 酿造桶也不会出'
    source: '据 BarrelWine.cs:22-98;RemainingConsumables.cs:173'
sources:
  - source: '收藏酒盲盒'
    detail: '四十七的酿酒商店货架上有「收藏酒盲盒」(坐标 0,13, 基础价 1600), 开盒等概率给一瓶收藏酒, 每次进店补一次货（据 FormalShopLayout.cs:67;RemainingConsumables.cs:173;RemainingItems.cs:89）'
    probability: '12 款收藏酒等概率, 每盒 1 瓶'
related:
  - 'be_wine_blindbox'
  - 'be_feimei_wine'
  - 'be_cat_yoyou_wine'
  - 'be_neon_dream_wine'
  - 'be_liunian_ager'
notes: '价格 521, 成品占 1×4 格; 与猫又又同为 521, 是 12 款收藏酒里最便宜的两瓶。(据 RemainingItems.cs:83-84)'
---
