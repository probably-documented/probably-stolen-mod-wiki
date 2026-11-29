---
item_id: 'ms_gold_coin'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '贵重品, 托勒密和相川圆都按 LUXURY_ITEM 收; 托勒密预算 6000, 相川圆 2500; 获救俘虏的货摊也会把它摆出来卖'
    source: '据 MsTradePolicy.cs:96,147-170,210-219'
  - type: 'limit'
    text: '不是货币: 不能拿去付款或找零, 数据里也没有配方和加工用途, 只有买卖价值'
    source: '据 MsItemCatalog.cs:115; MsCatalogAdditions.cs:98-102'
sources:
  - source: '相川姐妹商店'
    detail: '收藏品池 7 种(宝箱、两只布娃娃、心之匙、情书、红玫瑰、金币)每次抽 2 件（据 MsSistersShop.cs:44,88-97）'
  - source: '原版垃圾掉落表'
    detail: '登记进 junkTable, 权重 0.8（据 MsSupply.cs:62-71,173,181,185-192,194-211）'
  - source: '远征战利品'
    detail: '2~3 级任务和 4 级以上任务的结算池里都有金币, 车辆风格 ≥60 的稀有结算也有; 每件战利品独立从池里抽, 可能重复（据 MsExpedition.cs:183-203,334-348）'
related:
  - 'ms_item_008'
  - 'ms_item_011'
  - 'ms_rose'
  - 'ms_medal'
notes: '价格 100, 占 1×1 格; LUXURY_ITEM|MS; 货币类结算用信用点, 金币只作为贵重品存在。(据 MsItemCatalog.cs:115)'
---
