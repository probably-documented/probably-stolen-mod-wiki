---
item_id: 'be_rainbow_recipe_wine'
mod: 'brewing_expansion'
usage:
  - type: 'process'
    text: '可以进流年酒柜: 收藏酒绕过原版判定直接放行, 每个有效夜晚按 1 加 整数部分(质量÷125) 加陈化天数, 每天价值 +3 并带冰镇'
    source: '据 FormalCollectorAgeEligibility.cs:8-18;LiunianWineAge.cs:29-43'
  - type: 'sell'
    text: '基础价 666, 与其余 666 一档的收藏酒同价; 卖给客人按基础价值累计酿酒证书进度'
    source: '据 RemainingItems.cs:82,152;CertificateCustomerSale.cs:9-12'
  - type: 'limit'
    text: '酿不出来: 它不在 74 款配方酒表里, 只能从 1600 的收藏酒盲盒里开, 12 款收藏酒等概率, 单款约 8.3%'
    source: '据 RemainingConsumables.cs:14-16,173;RemainingItems.cs:73-84'
sources:
  - source: '收藏酒盲盒'
    detail: '盲盒基础价 1600, 摆在货架坐标(0,13); 双击开出一瓶, 盒里是收藏酒池的 12 款等概率抽取, 每次进店补一次货（据 FormalShopLayout.cs:67;RemainingConsumables.cs:173;Localization/zh.csv:350-351）'
    probability: '约 8.3%'
related:
  - 'be_wine_blindbox'
  - 'be_neon_dream_wine'
  - 'be_cat_yoyou_wine'
  - 'be_forgotten_xiaowo_wine'
  - 'be_liunian_ager'
notes: '价格 666, 成品占 1×4 格; 类型 ALCOHOL／SUBSTANCE／LUXURY_ITEM, 载入时挂上收藏酒的酒液化学数据。(据 RemainingItems.cs:82,241-249,304-307)'
---
