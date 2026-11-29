---
item_id: 'be_shuangqing_wine'
mod: 'brewing_expansion'
usage:
  - type: 'process'
    text: '箱子里的收藏酒也能养: 放进流年酒柜, 每晚按酒柜算出的陈化天数推进, 每 1 天价值 +3; 陈化后仍是收藏酒, 卖价按加过的价值算'
    source: '据 FormalCollectorAgeEligibility.cs:7-20;LiunianWineAge.cs:35-43'
  - type: 'sell'
    text: '基础价 666, 是收藏酒里最常见的价位(12 款里 9 款都是 666); 它属于 ALCOHOL, 卖掉会累计酿酒证书进度, 但不能在手册里查到配方'
    source: '据 RemainingItems.cs:74,241-249;BrewingManualRecipes.cs:180-268;CertificateCustomerSale.cs:9-12'
  - type: 'limit'
    text: '只在收藏酒盲盒池里, 不能自己酿; 与同价的海蓝幻梦、南风旧酿、绯莓春酿、霓虹幻梦、理想的尽头、罗浮梦、神奇猪猪、彩虹配方数值一致, 差别只在瓶身与文案'
    source: '据 RemainingConsumables.cs:14-16,173;RemainingItems.cs:73-84'
sources:
  - source: '收藏酒盲盒'
    detail: '四十七的店在货架坐标(0,13)摆收藏酒盲盒, 基础价 1600, 每次进店补货; 开盒时从收藏酒表按序收成的 12 款里等概率抽一款, 双清酿排在第 2（据 FormalShopLayout.cs:67;RemainingConsumables.cs:14-16,173;RemainingItems.cs:74）'
    probability: '12 款收藏酒等概率, 约 8.3%'
related:
  - 'be_wine_blindbox'
  - 'be_sea_blue_wine'
  - 'be_nanfeng_wine'
  - 'be_feimei_wine'
  - 'be_cat_yoyou_wine'
  - 'be_neon_illusion_wine'
notes: '价格 666, 成品占 1×4 格; 同为 666 的还有 8 款, 霓虹残梦 999, 猫又又与遗忘的小窝 521; 载入时挂酒液数据并按 3 级可陈化初始化。(据 RemainingItems.cs:73-84,152-153,248,304-307)'
---
