---
item_id: 'dwk_yangsheng_cup'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'process'
    text: '打开泡茶杯，装至少 749mL 水（杯容量 750mL），放入至少 1 个回甘果和 1 个养生果，可再加丝袜，然后点「开始浸泡」；材料和水会被消耗，杯名变成「浸泡中的回甘养生茶」'
    source: '据 DailyWearKitchen/Tea.cs:70-102、DailyWearKitchen/Tea.cs:197-256'
  - type: 'process'
    text: '带着这杯「浸泡中」的茶睡一觉，过夜后自动变成成品茶；品质由小/中/大回甘果（1/3/7 分）、养生果是否满 2 个、是否加丝袜（3 分）和水纯度决定，成品按五档定价 20/80/110/150/200'
    source: '据 DailyWearKitchen/Tea.cs:393-411、DailyWearKitchen/PlantTeaRules.cs:11-36'
  - type: 'use'
    text: '成品茶右键使用，喝掉 1 杯并触发效果：恶臭劣茶当天买入价 +10%、售卖收益 -10%；粗茶无额外效果；营养素茶免疫冰火两仪眼的新增重伤；精致甘茶再加顾客预算 +50%；养生尊茶 +150%，全部睡后结束'
    source: '据 DailyWearKitchen/Tea.cs:182-195、DailyWearKitchen/Tea.cs:303-340'
  - type: 'limit'
    text: '材料结算失败时杯子会变成「浸泡异常的泡茶杯」，这一杯不产茶，要把剩余材料取回；空杯不能直接喝'
    source: '据 DailyWearKitchen/Tea.cs:119-127、DailyWearKitchen/Tea.cs:245-251'
sources:
  - source: '沈绮罗夜间店铺'
    detail: '夜间开店时固定上架 5 个泡茶杯，价格 10；这是它唯一的固定进货渠道'
    probability: '每次开店固定 5 个（据 DailyWearKitchen/QiluoShop.cs:177-180）'
related:
  - 'dwk_huigan_medium'
  - 'dwk_huigan_small'
  - 'dwk_huigan_large'
  - 'dwk_yangsheng'
notes: '想冲「养生尊茶」要总分 ≥14：小、中、大回甘果全放（11 分），养生果满 2 个（1 分），加丝袜（3 分），水纯度 ≥99%（1 分），合计 16（据 DailyWearKitchen/PlantTeaRules.cs:11-57）。'
---
