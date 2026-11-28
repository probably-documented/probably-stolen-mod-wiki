---
item_id: 'dwk_lieyan_seed'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'plant'
    text: '放进水培箱种植；生长进度基数 32，植株需要养分和水（定义里是养分 250/75/30、水 150、污染 1.0）'
    source: '据 DailyWearKitchen/Plants.cs:145-163'
  - type: 'process'
    text: '成熟后收获烈焰角，每次至少 1 个，同时回收本种种子 1 到 2 颗'
    source: '据 DailyWearKitchen/Plants.cs:209-225、DailyWearKitchen/PlantTeaRules.cs:59-74'
  - type: 'limit'
    text: '它不能泡茶，泡茶杯只认回甘果和养生果；这个种子种出来的是当辣椒用的烈焰角'
    source: '据 DailyWearKitchen/Tea.cs:57-68、DailyWearKitchen/BrewingInterop.cs:26-33'
sources:
  - source: '沈绮罗夜间店铺'
    detail: '夜间开店时随机上架 5 包种子，从回甘果、养生果、烈焰角、黄金桃四种里有放回抽取'
    probability: '每个格位 25%，5 格独立；一次到访至少见到 1 包本种子约 76%（1-(3/4)^5，据 DailyWearKitchen/QiluoShop.cs:173-176）'
  - source: '收获回收'
    detail: '收获烈焰角时按植株健康度返还同种种子'
    probability: '健康 >80 固定 2 颗，≤50 固定 1 颗，51-80 时约一半出 2 颗（据 DailyWearKitchen/PlantTeaRules.cs:59-74）'
related:
  - 'dwk_lieyan'
  - 'dwk_cutpepper'
  - 'dwk_icefire'
  - 'dwk_huangjin_seed'
notes: '烈焰角和黄金桃都不当茶料，泡茶杯只收两种回甘果与养生果；烈焰角种出来是当辣椒用的（据 DailyWearKitchen/Tea.cs:57-68、DailyWearKitchen/BrewingInterop.cs:26-33）。'
---
