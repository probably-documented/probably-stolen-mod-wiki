---
item_id: 'be_forbidden_yeast_reactor'
mod: 'brewing_expansion'
usage:
  - type: 'craft'
    text: '当酵母用: 塞进空酒瓶的酵母位, 只加水不投果实也能开酿, 一天后出一瓶原版阴光莓果酿'
    source: '据 zh.csv `be_forbidden_yeast_reactor_description`;RemainingItems.cs:64,220-223'
  - type: 'craft'
    text: '酵母无限循环: 发酵完它还留在瓶里, 酿造桶用完会把它放回酵母位, 不用每瓶换新酵母'
    source: '据 RemainingItems.cs:220-223;BrewingBarrel.cs:317-320,491-498'
  - type: 'limit'
    text: '酵母强度 5, 与 20000 的高级反应器同级; 自身带 3 级违禁标记, 拿在手上就算违禁品'
    source: '据 RemainingItems.cs:63-64,226-235'
  - type: 'sell'
    text: '基础价 50000, 是本 mod 里单价最高的一件, 也能当奢侈品直接出售'
    source: '据 RemainingItems.cs:64,152'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚去酿酒商店, 货架上一件(坐标 10,7), 基础价 50000; 每次进店补一次货, 买走后要等下一趟（据 FormalShopLayout.cs:49;FormalShop.cs:170-189;RemainingItems.cs:64）'
related:
  - 'be_advanced_yeast_reactor'
  - 'be_golden_yeast_reactor'
  - 'be_large_brewing_barrel'
  - 'be_brewing_manual'
  - 'be_wine_yeast_hentai'
notes: '价格 50000, 占 2×2 格; 酵母强度 5, 违禁等级 3, 是 20000 高级反应器的两倍半。(据 RemainingItems.cs:63-64,226-235)'
---
