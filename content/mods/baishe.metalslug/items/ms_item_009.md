---
item_id: 'ms_item_009'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '艾伦·奥尼尔专门收这两只布娃娃, 预算 3000; 玩偶摆上他的柜台时会带折扣标记: 展示柜里摆着任一布娃娃就是 50%, 没摆则 30%'
    source: '据 MsTradePolicy.cs:182-193; MsCustomers.cs:250-253,441-447'
  - type: 'showcase'
    text: '把女孩布娃娃放进展示柜会额外把艾伦招来, 这一趟他只买不卖; 同一营业日只触发一次, 已经来过就不再刷'
    source: '据 MsAllenDoll.cs:5-54'
  - type: 'sell'
    text: '相川圆按 LUXURY_ITEM 收, 预算 2500; 获救俘虏的货摊里也卖女孩款'
    source: '据 MsTradePolicy.cs:96,210-219'
sources:
  - source: '相川姐妹商店'
    detail: '收藏品池 7 种每次抽 2 件（据 MsSistersShop.cs:44,88-97）'
  - source: '原版日用品掉落表'
    detail: '登记进 householdTable, 权重 0.8（据 MsSupply.cs:62-71,173,181,185-192,194-211）'
related:
  - 'ms_item_010'
  - 'ms_item_012'
  - 'ms_item_008'
notes: '价格 140, 占 2×2 格; LUXURY_ITEM|HOUSEHOLD|MS; 和 010 小熊款共用同一个召唤条件, 两只一起摆也只算一次。(据 MsItemCatalog.cs:18; MsAllenDoll.cs:7-16,23-27)'
---
