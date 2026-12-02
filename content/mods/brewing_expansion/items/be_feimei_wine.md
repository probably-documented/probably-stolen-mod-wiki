---
item_id: 'be_feimei_wine'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '它酿不出来: 开一瓶收藏酒盲盒, 在 12 款收藏酒里等概率抽到这一瓶, 盒里一次只有 1 瓶'
    source: '据 RemainingConsumables.cs:14-16,165-186;RemainingItems.cs:73-84'
  - type: 'process'
    text: '当成品酒摆进流年酒柜也能继续陈化, 每陈化 1 天价值 +3; 收藏酒只要不是假酒就保有陈化资格'
    source: '据 FormalCollectorAgeEligibility.cs:8-17;LiunianWineAge.cs:15,33'
  - type: 'sell'
    text: '基础价 666, 带 LUXURY_ITEM 类型, 可以按这个价卖给顾客, 销售额同样计入酿酒证书进度'
    source: '据 RemainingItems.cs:76,152,241-249;NiniCertificates.cs:15-34'
  - type: 'limit'
    text: '配方表里查不到它: 空瓶发酵和酿造桶都不会出这一瓶, 只能从盲盒拿'
    source: '据 BarrelWine.cs:22-98;RemainingConsumables.cs:173'
sources:
  - source: '收藏酒盲盒'
    detail: '夜晚去四十七的酿酒商店买「收藏酒盲盒」(坐标 0,13, 基础价 1600), 双击开盒等概率出一瓶收藏酒; 12 款里就有这一瓶, 每次进店补一次货（据 FormalShopLayout.cs:67;RemainingConsumables.cs:173;RemainingItems.cs:89;zh.csv `be_wine_blindbox_description`）'
    probability: '12 款收藏酒等概率, 每盒 1 瓶'
related:
  - 'be_wine_blindbox'
  - 'be_cat_yoyou_wine'
  - 'be_forgotten_xiaowo_wine'
  - 'be_nanfeng_wine'
  - 'be_shuangqing_wine'
  - 'be_liunian_ager'
notes: '价格 666, 成品占 1×4 格; 同为 666 的收藏酒还有 8 款, 另有 999 的霓虹残梦与 521 的猫又又、遗忘的小窝。(据 RemainingItems.cs:73-84)'
---
