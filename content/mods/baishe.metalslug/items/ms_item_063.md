---
item_id: 'ms_item_063'
mod: 'baishe.metalslug'
usage:
  - type: 'eat'
    text: '直接食用, 一份 450 热量; 不带罐头和肉类标签, 不受这两类饮食限制'
    source: '据 MsFoodNutritionRules.cs:12; MsFoodNutritionSpec.cs:11-16'
  - type: 'sell'
    text: '按 FOOD 出手: 获救俘虏、雪人、上班族都收食物, 火星人也收但压价; 两根普通香蕉合计 50, 一挂 55'
    source: '据 MsTradePolicy.cs:73-77,95-100,108,134-143'
  - type: 'showcase'
    text: '摆上展示柜, 食物类货值累计到 145 以上时会以 60% 概率把来访换成收食物的客人(获救俘虏、上班族、雪人、防化士兵、相川留美)'
    source: '据 MsVisits.cs:512,522,584-622,649-669'
sources:
  - source: '供给站每日补货'
    detail: '开门结算时自动登记, 初始 2 件、上限 4 件、每天补 1 件, 标价 55（据 MsSupply.cs:31-45）'
  - source: '打包食物掉落表'
    detail: '注册进 packedFoodTable, 权重 0.8（据 MsSupply.cs:165-211）'
related:
  - 'ms_item_079'
  - 'ms_item_064'
  - 'ms_item_066'
  - 'ms_item_074'
  - 'ms_item_065'
notes: '价格 55, 占 2×2 格; FOOD; 与单根香蕉(25)是同一类货的两种规格, 一挂按两根算还多 5 估值。(据 MsItemCatalog.cs:61,77)'
---
