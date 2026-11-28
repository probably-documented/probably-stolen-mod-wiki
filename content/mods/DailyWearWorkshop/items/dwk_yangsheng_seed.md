---
item_id: 'dwk_yangsheng_seed'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'plant'
    text: '放进水培箱种植；生长进度基数 32，植株需要养分和水（定义里是养分 250/75/30、水 150、污染 1.0）'
    source: '据 DailyWearKitchen/Plants.cs:145-163'
  - type: 'process'
    text: '成熟后收获养生果，同时回收本种种子 1 到 2 颗；养生果是泡茶的必需材料'
    source: '据 DailyWearKitchen/Plants.cs:209-225、DailyWearKitchen/PlantTeaRules.cs:59-74'
  - type: 'limit'
    text: '种子本身不能吃、不能泡茶；泡茶用的是它结出的养生果，而且至少要有 1 个'
    source: '据 DailyWearKitchen/Plants.cs:110-114、DailyWearKitchen/Tea.cs:57-68'
sources:
  - source: '沈绮罗夜间店铺'
    detail: '夜间开店时随机上架 5 包种子，从四种种子里有放回抽取，同一包可能重复出现'
    probability: '每个格位 25%，5 格独立；一次到访至少见到 1 包本种子约 76%（1-(3/4)^5，据 DailyWearKitchen/QiluoShop.cs:173-176）'
  - source: '收获回收'
    detail: '收获养生果时按植株健康度返还同种种子'
    probability: '健康 >80 固定 2 颗，≤50 固定 1 颗，51-80 时约一半出 2 颗（据 DailyWearKitchen/PlantTeaRules.cs:59-74）'
related:
  - 'dwk_yangsheng'
  - 'dwk_yangsheng_cup'
  - 'dwk_huigan_seed'
  - 'dwk_huigan_medium'
notes: '养生果种子价格 20，和回甘果种子同一档；烈焰角、黄金桃种子只要 12（据 DailyWearKitchen/Plants.cs:110）。'
---
