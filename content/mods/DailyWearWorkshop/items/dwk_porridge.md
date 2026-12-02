---
item_id: 'dwk_porridge'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'craft'
    text: '在砧板上制作：茶杯放进 0 号材料位、棕色搅拌杵放进 1 号位、小麦放进 2 号位；杯内至少 450ml 基础水、高品质水或纯水，把配料拖进杯子后持续移动搅拌杵搅拌，进度满时点完成制作'
    source: '据 DailyWearKitchen/Rules.cs:124-139、DailyWearKitchen/BoardState.cs:37-47、DailyWearKitchen/TrayUI.cs:663-689'
  - type: 'use'
    text: '柜台前有顾客时使用，获得一层「燕麦粥」：本次交易里日用品类的售卖收益 +30%、购买价格 -30%，效果可叠加，购买价格最低 1 信用点'
    source: '据 DailyWearKitchen/Effects.cs:93-106、DailyWearKitchen/Rules.cs:78-105'
  - type: 'use'
    text: '增益只挂在当前这位顾客身上，换下一位顾客就会清零，需要在新顾客到店后重新使用'
    source: '据 DailyWearKitchen/Effects.cs:63-72、DailyWearKitchen/Bootstrap.cs:663-697'
sources:
  - source: '砧板调配'
    detail: '茶杯 + 棕色搅拌杵 + 小麦，杯内至少 450ml 水；成品做好后直接放回库存，不需要额外容器'
    probability: '配方固定，不随机（据 DailyWearKitchen/Rules.cs:124-139、DailyWearKitchen/BoardState.cs:37-47）'
related:
  - 'dwk_mug'
  - 'dwk_brown'
  - 'dwk_latte'
  - 'dwk_snow'
  - 'dwk_firstsnow'
  - 'dwk_board'
notes: '只有日用品类（HOUSEHOLD_GOOD）吃到这项增益，食物、酒类等其它品类价格不变（据 DailyWearKitchen/Rules.cs:78-105、DailyWearKitchen/BuffUI.cs:49-53）。'
---
