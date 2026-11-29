---
item_id: 'ms_item_010'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '艾伦收货名单里的小熊款, 预算 3000; 报价同样带折扣标记, 展示柜里摆着玩偶按 50%, 没摆按 30%'
    source: '据 MsTradePolicy.cs:182-193; MsCustomers.cs:441-447'
  - type: 'showcase'
    text: '小熊款也能当诱饵: 展示柜里有它(或女孩款)就会把艾伦引到柜台; 触发按营业日记账, 一天最多一次'
    source: '据 MsAllenDoll.cs:7-16,19-54'
  - type: 'sell'
    text: '托勒密和相川圆按 LUXURY_ITEM 收; 获救俘虏的货摊只卖女孩款, 不卖小熊款'
    source: '据 MsTradePolicy.cs:96,165-170,210-219'
sources:
  - source: '相川姐妹商店'
    detail: '收藏品池 7 种每次抽 2 件（据 MsSistersShop.cs:44,88-97）'
  - source: '原版日用品掉落表'
    detail: '登记进 householdTable, 权重 0.8（据 MsSupply.cs:62-71,173,181,185-192,194-211）'
related:
  - 'ms_item_009'
  - 'ms_item_012'
  - 'ms_item_008'
notes: '价格 180, 占 2×2 格; LUXURY_ITEM|HOUSEHOLD|MS; 比女孩款贵 40, 但两者招来艾伦的条件完全相同。(据 MsItemCatalog.cs:19; MsAllenDoll.cs:7-16)'
---
