---
item_id: 'dwk_huigan_seed'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'plant'
    text: '放进水培箱种植；生长进度基数是 32，植株需要养分和水（定义里写的是养分 250/75/30、水 150、污染 1.0）'
    source: '据 DailyWearKitchen/Plants.cs:145-163'
  - type: 'process'
    text: '成熟后收获回甘果，按植株健康度分成小、中、大三档，同时回收本种种子 1 到 2 颗'
    source: '据 DailyWearKitchen/Plants.cs:209-225、DailyWearKitchen/PlantTeaRules.cs:59-74'
  - type: 'limit'
    text: '种子不能直接吃、也不能泡茶；它的用途只有种出植株，果实的用法要看回甘果那三篇'
    source: '据 DailyWearKitchen/Plants.cs:110-114、DailyWearKitchen/Tea.cs:57-68'
sources:
  - source: '沈绮罗夜间店铺'
    detail: '夜间开店时随机上架 5 包种子，从四种种子里有放回抽取，同一包可能重复出现'
    probability: '每个格位 25%，5 格独立；一次到访至少见到 1 包本种子约 76%（1-(3/4)^5，据 DailyWearKitchen/QiluoShop.cs:173-176）'
  - source: '收获回收'
    detail: '收获回甘果时按植株健康度返还同种种子，健康和随机数一起决定数量'
    probability: '健康 >80 固定 2 颗，≤50 固定 1 颗，51-80 时约一半出 2 颗（据 DailyWearKitchen/PlantTeaRules.cs:59-74）'
related:
  - 'dwk_huigan_small'
  - 'dwk_huigan_medium'
  - 'dwk_huigan_large'
  - 'dwk_yangsheng_cup'
notes: '植株登记时启用了「收获返种」，所以收果会顺带拿回种子；水培箱的补水补肥由游戏原生机制结算（据 DailyWearKitchen/Plants.cs:147-163）。'
---
