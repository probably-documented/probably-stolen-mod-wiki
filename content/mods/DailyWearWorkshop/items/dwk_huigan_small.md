---
item_id: 'dwk_huigan_small'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'use'
    text: '按食物处理，可以直接食用；个头小、几乎填不饱肚子，主要是养生和泡茶的材料'
    source: '据 DailyWearKitchen/Plants.cs:181-188、DailyWearKitchen/Plants.cs:113'
  - type: 'craft'
    text: '作为泡茶杯的原料之一投入，和养生果、750mL 水一起泡；计分时小果只算 1 分，中果 3 分、大果 7 分，同一杯里同档放几个都只算一次'
    source: '据 DailyWearKitchen/Tea.cs:57-68、DailyWearKitchen/PlantTeaRules.cs:11-15'
  - type: 'limit'
    text: '没有单独的种子，只能种回甘果再从收获里分档得到；夜间店铺也不直接卖果实，只卖种子和泡茶杯'
    source: '据 DailyWearKitchen/Plants.cs:214-218、DailyWearKitchen/QiluoShop.cs:173-193'
sources:
  - source: '回甘果植株收获'
    detail: '回甘果成熟收获时按植株健康度把小、中、大果分档输出，小果是最低一档'
    probability: '分档阈值在原生 PlantHarvest.SplitByHealth 里，mod 源码没有给出，无法计算'
  - source: '种子种植'
    detail: '种下回甘果种子后在水培箱里长出回甘果植株，收获时才会得到果实'
    probability: '按收获数与健康度分配三档（据 DailyWearKitchen/Plants.cs:214-218），具体比例未给出'
related:
  - 'dwk_huigan_medium'
  - 'dwk_huigan_large'
  - 'dwk_huigan_seed'
  - 'dwk_yangsheng_cup'
notes: '三档回甘果共用同一段描述，泡茶时的分数不同；想冲高档茶要小、中、大三种都放（据 DailyWearKitchen/PlantTeaRules.cs:11-15）。'
---
