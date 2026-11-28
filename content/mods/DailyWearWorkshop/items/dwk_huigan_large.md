---
item_id: 'dwk_huigan_large'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'use'
    text: '按食物处理，可以直接食用；个头最大，占 2×2 格，但描述里仍然说它填不饱肚子'
    source: '据 DailyWearKitchen/Plants.cs:181-188、DailyWearKitchen/Plants.cs:114'
  - type: 'craft'
    text: '泡茶杯里最值钱的一档回甘果：计分时大果算 7 分，一杯里只算一次；搭配中果、小果可以把总分推得更高'
    source: '据 DailyWearKitchen/Tea.cs:57-68、DailyWearKitchen/PlantTeaRules.cs:11-15'
  - type: 'limit'
    text: '只能从回甘果植株的收获里分到，分档时看植株健康度；它没有单独的种子，也不能直接种'
    source: '据 DailyWearKitchen/Plants.cs:17-25、DailyWearKitchen/Plants.cs:214-218'
sources:
  - source: '回甘果植株收获'
    detail: '收获回甘果时按植株健康度分成小、中、大三档，大果是最高一档'
    probability: '分档阈值在原生 PlantHarvest.SplitByHealth 里，mod 源码没有给出，无法计算'
  - source: '无直接购买渠道'
    detail: '夜间店铺只卖种子和泡茶杯，果实要自己种；垃圾场与日用品商人的货单里也没有它'
    probability: '每店每次固定 5 包种子、5 个泡茶杯（据 DailyWearKitchen/QiluoShop.cs:173-180）'
related:
  - 'dwk_huigan_small'
  - 'dwk_huigan_medium'
  - 'dwk_huigan_seed'
  - 'dwk_yangsheng_cup'
notes: '三档里只有大果是 2×2 格、价格 18；泡茶时分数也是最高的一档（据 DailyWearKitchen/Plants.cs:114、DailyWearKitchen/PlantTeaRules.cs:11-15）。'
---
