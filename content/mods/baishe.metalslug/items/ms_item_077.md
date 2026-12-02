---
item_id: 'ms_item_077'
mod: 'baishe.metalslug'
usage:
  - type: 'eat'
    text: '当 FOOD 直接吃, 一只 500 热量, 单价 90, 按热量算比同价位的小件食物划算得多'
    source: '据 MsFoodNutritionRules.cs:26 与 MsItemCatalog.cs:75'
  - type: 'sell'
    text: '90 元上柜出售; 菲奥与雪人的收购清单都含 FOOD, 卖给他们按原版估价结算'
    source: '据 MsItemCatalog.cs:75 与 MsTradePolicy.cs:60, 75'
  - type: 'mod'
    text: 'food 类: 小卖部货单按天补货, 同时进原版包装食品掉落表 packedFoodTable'
    source: '据 MsSupply.cs:34-44, 63-72, 167, 208'
sources:
  - source: '小卖部货单'
    detail: '日终结算时补进货单: 初始 2 件, 上限 4 件, 每天补 1 件, 单价 90 (据 MsSupply.cs:34-44; MsItemCatalog.cs:75)'
    probability: '每天 +1'
  - source: '原版包装食品掉落表'
    detail: 'packedFoodTable 权重 0.8, 与其它 food 类共用 (据 MsSupply.cs:63-72, 208)'
    probability: '权重 0.8'
related:
  - 'ms_item_066'
  - 'ms_item_075'
  - 'ms_item_079'
  - 'ms_item_063'
notes: '2×2 格, 价格 90, 热量 500, 分类只有 FOOD 与 MS (据 MsItemCatalog.cs:75; MsFoodNutritionRules.cs:26)。'
---
