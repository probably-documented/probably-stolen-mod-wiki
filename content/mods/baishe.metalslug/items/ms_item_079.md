---
item_id: 'ms_item_079'
mod: 'baishe.metalslug'
usage:
  - type: 'eat'
    text: '当 FOOD 直接吃, 一根 150 热量, 只占 1×1 格, 适合塞在货架缝里'
    source: '据 MsFoodNutritionRules.cs:28 与 MsItemCatalog.cs:77'
  - type: 'sell'
    text: '25 元上柜; 菲奥与雪人都收 FOOD 类'
    source: '据 MsItemCatalog.cs:77 与 MsTradePolicy.cs:60, 75'
  - type: 'mod'
    text: 'food 类: 小卖部货单按天补货, 也进原版包装食品掉落表'
    source: '据 MsSupply.cs:34-44, 63-72, 167, 208'
sources:
  - source: '小卖部货单'
    detail: '日终结算时补进货单: 初始 2 件, 上限 4 件, 每天补 1 件, 单价 25 (据 MsSupply.cs:34-44; MsItemCatalog.cs:77)'
    probability: '每天 +1'
  - source: '原版包装食品掉落表'
    detail: 'packedFoodTable 权重 0.8 (据 MsSupply.cs:63-72, 208)'
    probability: '权重 0.8'
related:
  - 'ms_item_063'
  - 'ms_item_077'
  - 'ms_item_074'
  - 'ms_item_067'
notes: '1×1 格, 价格 25, 热量 150; 和 2×2, 55 元, 450 热量的成串香蕉 ms_item_063 是两种货 (据 MsItemCatalog.cs:61, 77; MsFoodNutritionRules.cs:12, 28)。'
---
