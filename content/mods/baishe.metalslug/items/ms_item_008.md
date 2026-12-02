---
item_id: 'ms_item_008'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '相川留美按箱子类收: 她的收购名单里点名了宝箱, 预算 3000; 托勒密和相川圆则按 LUXURY_ITEM 收'
    source: '据 MsTradePolicy.cs:147-170,200-219'
  - type: 'sell'
    text: '获救俘虏的货摊会卖它, 卖单共 10 件, 每趟随机上 4 件; 从他手里买回按 220 的估值算'
    source: '据 MsTradePolicy.cs:90-100; MsCustomers.cs:522-554'
sources:
  - source: '相川姐妹商店'
    detail: '收藏品池 7 种每次抽 2 件, 宝箱是其中之一（据 MsSistersShop.cs:44,88-97）'
  - source: '远征战利品'
    detail: '2~3 级任务和 4 级以上任务的结算池里都有它, 车辆风格 ≥60 的稀有结算也出（据 MsExpedition.cs:334-348）'
  - source: '原版垃圾掉落表'
    detail: '登记进 junkTable, 权重 0.8（据 MsSupply.cs:62-71,173,181,185-192,194-211）'
related:
  - 'ms_item_009'
  - 'ms_item_010'
  - 'ms_item_011'
  - 'ms_item_012'
  - 'ms_gold_coin'
notes: '价格 220, 占 2×3 格; LUXURY_ITEM|MS; 只是收藏品, 打不开, 也没有内容物, 箱子逻辑只挂在三种军备箱上。(据 MsItemCatalog.cs:17,166-169)'
---
