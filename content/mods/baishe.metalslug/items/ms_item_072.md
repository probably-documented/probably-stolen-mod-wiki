---
item_id: 'ms_item_072'
mod: 'baishe.metalslug'
usage:
  - type: 'eat'
    text: '直接当 FOOD 吃: 一根 100 热量, 占 1×2 格'
    source: '据 MsItemCatalog.cs:70 与 MsFoodNutritionRules.cs:21'
  - type: 'drag-target'
    text: '拖进鸟窝喂鸡: 100 热量只够成鸡一天 300 的三分之一, 一根顶不上一天, 但能和白菜、白萝卜混着用把窝里的余粮凑平'
    source: '据 MsChicken.cs:518-566 与 MsChickenRules.cs:118-124'
  - type: 'sell'
    text: '25 元上柜按 FOOD 卖; 小卖部货单每天补 1 根, 上限 4 根'
    source: '据 MsSupply.cs:28-47; MsItemCatalog.cs:70'
sources:
  - source: '小卖部货单'
    detail: 'CommissaryData 每天结算时给 food 类补齐一格: 初始 2 件, 上限 4 件, 每天补 1 件, 单价 25 (据 MsSupply.cs:28-47)'
    probability: '每天 +1'
  - source: '原版包装食品掉落表'
    detail: 'packedFoodTable 权重 0.8 (据 MsSupply.cs:50-74, 165-211)'
    probability: '权重 0.8'
related:
  - 'ms_item_069'
  - 'ms_cabbage'
  - 'ms_chicken_feed'
  - 'ms_chicken'
notes: '1×2 格, 价格 25, 热量 100; 分类 FOOD|MS, 掉落类 food; 和白萝卜、白菜一样是窝里能喂的蔬菜 (据 MsItemCatalog.cs:70; MsFoodNutritionRules.cs:21; MsChicken.cs:518-566)。'
---
