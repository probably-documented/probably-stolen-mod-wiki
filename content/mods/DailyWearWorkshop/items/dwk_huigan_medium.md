---
item_id: 'dwk_huigan_medium'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'use'
    text: '按食物处理，可以直接食用；描述里说它很难填饱肚子，主要价值在养生和泡茶'
    source: '据 DailyWearKitchen/Plants.cs:181-188、DailyWearKitchen/Plants.cs:111'
  - type: 'craft'
    text: '泡茶杯的核心原料之一；计分时中果算 3 分，比小果高、比大果低，同一杯里同档只算一次'
    source: '据 DailyWearKitchen/Tea.cs:57-68、DailyWearKitchen/PlantTeaRules.cs:11-15'
  - type: 'limit'
    text: '它是回甘果植株的基准产物，小果和大果都从同一批收获里按健康度分出去，没有单独的种子'
    source: '据 DailyWearKitchen/Plants.cs:17-25、DailyWearKitchen/Plants.cs:214-218'
sources:
  - source: '回甘果植株收获'
    detail: '水培箱里种回甘果种子，成熟后收获；中果是植株本来对应的果实，另两档由收获分档产生'
    probability: '分档阈值在原生 PlantHarvest.SplitByHealth 里，mod 源码没有给出，无法计算'
  - source: '无直接购买渠道'
    detail: '沈绮罗夜间店铺只上架四种种子和泡茶杯，不上架已经摘下来的果实'
    probability: '每次开店固定 5 包种子、5 个泡茶杯（据 DailyWearKitchen/QiluoShop.cs:173-180）'
related:
  - 'dwk_huigan_small'
  - 'dwk_huigan_large'
  - 'dwk_huigan_seed'
  - 'dwk_yangsheng_cup'
notes: '中果占 1×2 格，价格 12；小果 8、大果 18，数据里的差价与泡茶分数一致（据 DailyWearKitchen/Plants.cs:111-114）。'
---
