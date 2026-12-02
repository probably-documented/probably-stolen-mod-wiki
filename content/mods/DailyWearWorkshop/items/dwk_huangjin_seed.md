---
item_id: 'dwk_huangjin_seed'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'plant'
    text: '放进水培箱种植；生长进度基数 32，植株需要养分和水（定义里是养分 250/75/30、水 150、污染 1.0）'
    source: '据 DailyWearKitchen/Plants.cs:145-163'
  - type: 'process'
    text: '成熟后收获黄金桃，同时回收本种种子 1 到 2 颗；黄金桃可以当柠檬参与饮品配方'
    source: '据 DailyWearKitchen/Plants.cs:209-225、DailyWearKitchen/BrewingInterop.cs:8-15'
  - type: 'process'
    text: '这个品种自带「酸成分生产」特性：植株登记时就挂上了该特性，收获物会按品级被注入酸成分（2000 乘品级系数）'
    source: '据 DailyWearKitchen/Plants.cs:133-143、DailyWearKitchen/Plants.cs:156-159'
sources:
  - source: '沈绮罗夜间店铺'
    detail: '夜间开店时随机上架 5 包种子，四种种子有放回抽取，同一包可能重复出现'
    probability: '每个格位 25%，5 格独立；一次到访至少见到 1 包本种子约 76%（1-(3/4)^5，据 DailyWearKitchen/QiluoShop.cs:173-176）'
  - source: '收获回收'
    detail: '收获黄金桃时按植株健康度返还同种种子'
    probability: '健康 >80 固定 2 颗，≤50 固定 1 颗，51-80 时约一半出 2 颗（据 DailyWearKitchen/PlantTeaRules.cs:59-74）'
related:
  - 'dwk_huangjin'
  - 'dwk_lieyan_seed'
  - 'dwk_huigan_seed'
  - 'dwk_snow'
notes: '自带酸特性是黄金桃独有的，其余三种种子没有；种出来的果实因此可能带化学品容器标签（据 DailyWearKitchen/Plants.cs:133-143、DailyWearKitchen/Plants.cs:156-159）。'
---
