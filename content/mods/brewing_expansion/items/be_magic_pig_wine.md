---
item_id: 'be_magic_pig_wine'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '酿不出来: 开一瓶收藏酒盲盒, 在 12 款收藏酒里等概率抽到这一瓶, 盒里一次只出 1 瓶'
    source: '据 RemainingConsumables.cs:14-16,173;RemainingItems.cs:80'
  - type: 'process'
    text: '当成品酒摆进流年酒柜也能继续陈化, 每个有效夜晚加 1 天龄, 每加 1 天价值 +3; 收藏酒只要不是假酒就保有陈化资格'
    source: '据 FormalCollectorAgeEligibility.cs:8-18;LiunianWineAge.cs:29-43;LiunianExtendedDailyAge.cs:5-18'
  - type: 'sell'
    text: '基础价 666, 带 LUXURY_ITEM 类型, 可以按这个价卖给顾客, 销售额同样计入酿酒证书进度'
    source: '据 RemainingItems.cs:80,241-249;CertificateCustomerSale.cs:9-12'
  - type: 'limit'
    text: '74 款配方酒表里没有它: 空瓶发酵与酿造桶都出不了, 果实配错只会落到杂酿、异调、错付、余烬这几款兜底酒'
    source: '据 BarrelWine.cs:22-98,410-419'
sources:
  - source: '收藏酒盲盒'
    detail: '夜晚去四十七的酿酒商店买收藏酒盲盒(货架坐标 0,13, 基础价 1600), 双击开盒等概率出一瓶; 12 款里有这一瓶, 每次进店补一次货（据 FormalShopLayout.cs:67;RemainingConsumables.cs:173;RemainingItems.cs:89;zh.csv:351）'
    probability: '约 8.3%'
related:
  - 'be_wine_blindbox'
  - 'be_cat_yoyou_wine'
  - 'be_feimei_wine'
  - 'be_ideal_end_wine'
  - 'be_liunian_ager'
notes: '价格 666, 成品占 1×4 格; 收藏酒里同为 666 的还有 8 款, 另有 999 的霓虹残梦与 521 的猫又又、遗忘的小窝; 载入时按收藏酒挂上酒液化学数据, 并抹掉自定义名字。(据 RemainingItems.cs:73-84,304-307;BrewingWineText.cs:34-53)'
---
