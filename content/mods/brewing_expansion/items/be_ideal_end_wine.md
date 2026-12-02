---
item_id: 'be_ideal_end_wine'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '酿不出来, 只能开收藏酒盲盒: 盒里 12 款收藏酒等概率, 这一瓶约占 1/12'
    source: '据 RemainingConsumables.cs:14-16,173;RemainingItems.cs:73-84'
  - type: 'process'
    text: '当成品酒进流年酒柜陈化, 每有效夜晚按 1 加 整数部分(质量÷125) 的天数加龄, 每加 1 天价值 +3; 收藏酒只要不是假酒就保有陈化资格'
    source: '据 FormalCollectorAgeEligibility.cs:8-18;LiunianWineAge.cs:29-43'
  - type: 'sell'
    text: '基础价 666, 带 LUXURY_ITEM 类型, 卖给客人按这个价结算, 销售额同样计入酿酒证书进度'
    source: '据 RemainingItems.cs:78,152,241-249;NiniCertificates.cs:16-23'
  - type: 'limit'
    text: '74 款配方酒表里没有它: 空瓶发酵、酿造桶、原浆这几条路都出不了, 果实配错也只会落到杂酿、异调、错付、余烬这几款兜底酒'
    source: '据 BarrelWine.cs:22-98,410-419'
sources:
  - source: '收藏酒盲盒'
    detail: '夜晚去四十七的酿酒商店, 货架坐标(0,13)摆着收藏酒盲盒, 基础价 1600; 双击开出一瓶收藏酒, 每次进店补一件（据 FormalShopLayout.cs:67;RemainingItems.cs:89;RemainingConsumables.cs:173）'
    probability: '约 8.3%'
related:
  - 'be_wine_blindbox'
  - 'be_feimei_wine'
  - 'be_shuangqing_wine'
  - 'be_nanfeng_wine'
  - 'be_liunian_ager'
notes: '价格 666, 成品占 1×4 格; 同为 666 的收藏酒另有 8 款, 999 的霓虹残梦与 521 的猫又又、遗忘的小窝各成一档。(据 RemainingItems.cs:73-84)'
---
