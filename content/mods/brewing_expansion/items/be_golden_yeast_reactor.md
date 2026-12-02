---
item_id: 'be_golden_yeast_reactor'
mod: 'brewing_expansion'
usage:
  - type: 'craft'
    text: '放进空酒瓶或酿造桶的酵母位代替普通酵母; 发酵完它不会被吃掉, 桶里那一份用完还会被放回酵母位'
    source: '据 RemainingItems.cs:62,219-231;BrewingBarrel.cs:317-320,491-498'
  - type: 'limit'
    text: '酵母强度 4, 比高级与禁忌反应器的 5 低一级; 按说明它把发酵时间从两天压到一天'
    source: '据 RemainingItems.cs:62,226;zh.csv `be_golden_yeast_reactor_description`'
  - type: 'sell'
    text: '基础价 1000, 不带违禁标记, 可以当普通奢侈品卖给顾客'
    source: '据 RemainingItems.cs:62,219-231;NiniCertificates.cs:15-34'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚去酿酒商店, 货架上一台(坐标 6,7), 基础价 1000; 每次进店补一次货, 买走后要等下一趟（据 FormalShopLayout.cs:47;FormalShop.cs:170-189;RemainingItems.cs:62）'
related:
  - 'be_advanced_yeast_reactor'
  - 'be_forbidden_yeast_reactor'
  - 'be_large_brewing_barrel'
  - 'be_brewing_manual'
  - 'be_wine_yeast_hentai'
notes: '价格 1000, 占 2×2 格; 酵母强度 4, 同排货架还有 20000 的高级款与 50000 的禁忌款, 只有后两款带违禁标记。(据 RemainingItems.cs:62-64,226-235;FormalShopLayout.cs:47-49)'
---
