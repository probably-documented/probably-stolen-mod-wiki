---
item_id: 'rld_rice_grain'
mod: red_light_district
title: ''
usage:
  - type: 'consume'
    text: '作为食物直接吃掉，登记为 FOOD 类、热量 500；也可以当成普通稻米存着，等有合适的人才再拿去制曲'
    source: '据 KuchikamiWine.cs:553-617（InitFoodItem 500、FOOD 类型）'
  - type: 'drag-target'
    text: '拖到带[处]标签的人才身上制曲：消耗 1 份稻米，原地生成 1 份[[rld_kuchikami_yeast]]；人才没有[处]标签会红字拒绝，稻米不消耗'
    source: '据 KuchikamiWine.cs:662-773、775-816'
  - type: 'substitute'
    text: '游戏本体的稻米 `be_rice_fruit` 与本物品在制曲判定里等价，两份都能用来嚼曲'
    source: '据 KuchikamiWine.cs:645-660'
sources:
  - source: '弹珠小游戏敌人'
    detail: '普通敌人原本携带的战利品有 2% 概率被换成一份本 mod 稻米；BOSS 之外每只敌人都按这条判定'
    probability: '2%（据 BallMinigame.cs:1787）'
  - source: '弹珠小游戏 BOSS 物品池'
    detail: 'BOSS 的 17 项物品池里包含稻米，抽中后作为场上的战利品使用'
    probability: '池内均等抽取，约 1/17（据 BallMinigame.cs:612-616、2261-2264、5361-5392）'
related:
  - 'rld_kuchikami_yeast'
  - 'rld_shengdi_wine'
  - 'redlight_prison_cell'
notes: '源码里没有给这份稻米安排种植或商店进货的途径；除弹珠战利品外，只能靠游戏本体的稻米顶替制曲。制曲时酵母放不下会被丢弃，但稻米已经扣掉（据 KuchikamiWine.cs:744-765）。'
---
