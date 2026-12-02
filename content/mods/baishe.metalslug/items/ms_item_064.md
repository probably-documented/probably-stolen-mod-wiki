---
item_id: 'ms_item_064'
mod: 'baishe.metalslug'
usage:
  - type: 'eat'
    text: '直接食用, 一笼 1200 热量, 与桶装苹果并列最高; 不带罐头和肉类标签'
    source: '据 MsFoodNutritionRules.cs:13; MsFoodNutritionSpec.cs:11-16'
  - type: 'sell'
    text: '按 FOOD 出手: 获救俘虏、雪人、上班族收食物, 获救俘虏那边自己也会卖一笼; 占地比一般食物大, 摆柜前先量格子'
    source: '据 MsItemCatalog.cs:62; MsTradePolicy.cs:73-77,95-100,108'
  - type: 'showcase'
    text: '放进展示柜, 食物类货值累计到 145 以上时会把来访以 60% 概率换成收食物的客人, 一笼 120 的估值两件就够线'
    source: '据 MsVisits.cs:512,522,584-622,649-669'
sources:
  - source: '供给站每日补货'
    detail: '初始 2 件、上限 4 件、每天补 1 件, 标价 120（据 MsSupply.cs:31-45）'
  - source: '打包食物掉落表'
    detail: '与香蕉等食物同池, 注册在 packedFoodTable, 权重 0.8（据 MsSupply.cs:165-211）'
  - source: '远征战利品'
    detail: '1 级远征的固定货单里就有包子, 每件从 4 种货里随机（据 MsExpedition.cs:336-346）'
    probability: '1 级远征每件 1/4'
related:
  - 'ms_item_063'
  - 'ms_item_065'
  - 'ms_item_066'
  - 'ms_item_070'
  - 'ms_item_069'
notes: '价格 120, 占 2×3 格; FOOD; 热量 1200, 一份接近三份香蕉, 但格子占用也更大。(据 MsItemCatalog.cs:62; MsFoodNutritionRules.cs:13)'
---
