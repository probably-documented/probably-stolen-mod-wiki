---
item_id: 'ms_item_067'
mod: 'baishe.metalslug'
usage:
  - type: 'eat'
    text: '直接当 FOOD 吃: 一颗 320 热量, 只占 1×1 格, 是单格热量偏高的水果'
    source: '据 MsItemCatalog.cs:65 与 MsFoodNutritionRules.cs:16'
  - type: 'drag-target'
    text: '拖进鸟窝喂鸡: 320 热量略高于成鸡每天 300 的胃口, 一颗就能把当天的饥饿往下压一截; 鸡仔每天只要 180'
    source: '据 MsChicken.cs:518-566 与 MsChickenRules.cs:118-124'
  - type: 'sell'
    text: '35 元上柜按 FOOD 卖; 小卖部货单里占一格, 每天补 1 颗, 上限 4 颗'
    source: '据 MsSupply.cs:28-47; MsItemCatalog.cs:65'
sources:
  - source: '小卖部货单'
    detail: 'CommissaryData 每天结算时给 food 类补齐一格: 初始 2 件, 上限 4 件, 每天补 1 件, 单价 35 (据 MsSupply.cs:28-47)'
    probability: '每天 +1'
  - source: '原版包装食品掉落表'
    detail: '登记进 packedFoodTable, 权重 0.8 (据 MsSupply.cs:50-74, 165-211)'
    probability: '权重 0.8'
related:
  - 'ms_item_066'
  - 'ms_item_074'
  - 'ms_item_069'
  - 'ms_cabbage'
  - 'ms_chicken'
notes: '1×1 格, 价格 35, 热量 320; 分类 FOOD|MS, 掉落类 food (据 MsItemCatalog.cs:65; MsFoodNutritionRules.cs:16)。'
---
