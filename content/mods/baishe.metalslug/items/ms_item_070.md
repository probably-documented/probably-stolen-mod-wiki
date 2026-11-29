---
item_id: 'ms_item_070'
mod: 'baishe.metalslug'
usage:
  - type: 'eat'
    text: '直接当 FOOD 吃: 一罐 600 热量, 带罐头标签, 开罐就能吃, 不用上篝火'
    source: '据 MsItemCatalog.cs:68 与 MsFoodNutritionRules.cs:19; MsFoodNutrition.cs:9-13'
  - type: 'sell'
    text: '45 元上柜按 FOOD 卖; 叛军士兵的货单里也有罐头, 他会把它当军需补给摆出来卖, 单笔预算 1800'
    source: '据 MsSupply.cs:28-47; MsTradePolicy.cs:81-90'
  - type: 'limit'
    text: '雪人不收罐头: 他的收购条件里明确排除带 CANNED_FOOD_TAG 或 PROCESSED_FOOD 的东西, 想清库存只能找别家 FOOD 买家'
    source: '据 MsTradePolicy.cs:70-79, 403-412; MsFoodNutrition.cs:26-31'
sources:
  - source: '叛军士兵货单'
    detail: '叛军士兵来访时从 6 类货里挑着卖, 罐头是其中之一, 预算 1800; 他要的货是 MILITARY / FIREARM / MEDICAL, 罐头只用来卖给你 (据 MsTradePolicy.cs:81-90)'
  - source: '小卖部货单'
    detail: 'CommissaryData 每天结算时给 food 类补齐一格: 初始 2 件, 上限 4 件, 每天补 1 件, 单价 45 (据 MsSupply.cs:28-47)'
    probability: '每天 +1'
  - source: '原版包装食品掉落表'
    detail: 'packedFoodTable 权重 0.8 (据 MsSupply.cs:50-74, 165-211)'
    probability: '权重 0.8'
related:
  - 'ms_item_071'
  - 'ms_item_080'
  - 'ms_roast_chicken'
  - 'ms_item_066'
notes: '2×2 格, 价格 45, 热量 600; 分类 FOOD|MS, 掉落类 food; 初始化与刷新时都会打开 CANNED_FOOD_TAG, 所以热量照算但会被雪人拒收 (据 MsItemCatalog.cs:68; MsFoodNutritionRules.cs:19; MsFoodNutrition.cs:9-32)。'
---
