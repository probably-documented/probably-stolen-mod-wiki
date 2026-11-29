---
item_id: 'be_sea_blue_wine'
mod: 'brewing_expansion'
usage:
  - type: 'process'
    text: '可以进流年酒柜继续陈化: 只要不是假酒, 收藏酒也能通过 CanAgeWine 判定; 每推进 1 天价值 +3, 瓶里带的 AGE_VALUE_MOD_PER_DAY_INT 优先'
    source: '据 FormalCollectorAgeEligibility.cs:7-20;LiunianWineAge.cs:35-43'
  - type: 'sell'
    text: '基础价 666; 带 ALCOHOL 类型, 卖给非周行商人的客人时会计入酿酒证书的销售进度; 收藏酒不能酿, 想抬价只能靠陈化'
    source: '据 RemainingItems.cs:81,241-249;CertificateCustomerSale.cs:9-12'
  - type: 'limit'
    text: '酿不出来: 空瓶发酵、酿造桶与 74 款配方酒表都不出这一瓶; 收藏酒盲盒的池子按收藏酒表顺序收录 12 款, 海蓝幻梦排在第 9'
    source: '据 RemainingConsumables.cs:14-16,173;BarrelWine.cs:22-98'
sources:
  - source: '收藏酒盲盒'
    detail: '夜晚在四十七酿酒商店买「收藏酒盲盒」(货架坐标 0,13, 基础价 1600), 双击开出一瓶收藏酒; 池子由收藏酒表按序收成 12 款, 每款等概率（据 FormalShopLayout.cs:67;RemainingConsumables.cs:14-16,173;RemainingItems.cs:89）'
    probability: '12 款收藏酒等概率, 约 8.3%'
related:
  - 'be_wine_blindbox'
  - 'be_shuangqing_wine'
  - 'be_cat_yoyou_wine'
  - 'be_neon_dream_wine'
  - 'be_liunian_ager'
notes: '价格 666, 成品占 1×4 格; 同为 666 的收藏酒还有 8 款, 霓虹残梦 999, 猫又又与遗忘的小窝 521; 载入时用 WineChemistry.EnsureLoaded 挂上酒液数据, 并按 3 级可陈化初始化。(据 RemainingItems.cs:73-84,152-153,248,304-307)'
---
