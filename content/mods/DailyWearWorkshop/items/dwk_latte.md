---
item_id: 'dwk_latte'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'craft'
    text: '在砧板上制作：茶杯放进 0 号材料位、黑色搅拌杵放进 1 号位、咖啡豆放进 2 号位；杯内至少 450ml 基础水、高品质水或纯水，把咖啡豆拖进杯子后持续移动搅拌杵搅拌，进度满时点完成制作'
    source: '据 DailyWearKitchen/Rules.cs:124-139、DailyWearKitchen/BoardState.cs:37-47、DailyWearKitchen/TrayUI.cs:663-689'
  - type: 'use'
    text: '使用后立即把丝袜大盗排进到店队列，并消耗这一杯；店里暂时没有顾客时也能用，排队的大盗会在下一次叫号时进店'
    source: '据 DailyWearKitchen/Effects.cs:56-61、DailyWearKitchen/Visitors.cs:332-341、DailyWearKitchen/Visitors.cs:368-429'
  - type: 'use'
    text: '它没有饮用类增益，使用只等于叫人；想靠饮品赚钱应改用牛奶燕麦粥或初雪'
    source: '据 DailyWearKitchen/Effects.cs:50-124、DailyWearKitchen/Rules.cs:60-76'
sources:
  - source: '砧板调配'
    detail: '茶杯 + 黑色搅拌杵 + 咖啡豆，杯内至少 450ml 水；配方固定，不需要砧板以外的设备'
    probability: '配方固定，不随机（据 DailyWearKitchen/Rules.cs:124-139、DailyWearKitchen/BoardState.cs:37-47）'
related:
  - 'dwk_mug'
  - 'dwk_black'
  - 'dwk_porridge'
  - 'dwk_snow'
  - 'dwk_pillow_blind_box'
notes: '叫来的丝袜大盗每次到访只摆 5 瓶风油精、2 袋咖啡豆、2 个枕头盲盒和一批鞋袜，咖啡豆被他买走后 Latte 就断了原料（据 DailyWearKitchen/Visitors.cs:496-583）。'
---
