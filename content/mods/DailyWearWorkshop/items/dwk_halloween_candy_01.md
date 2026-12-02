---
item_id: 'dwk_halloween_candy_01'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'food'
    text: '作为食物直接食用;FOOD 类食物,食物值 30,价格 2'
    source: '据 DailyWearKitchen/Halloween.cs:60、DailyWearKitchen/Catalog.cs:152-155'
  - type: 'trade'
    text: '可以当普通货物摆在柜台上卖给顾客:南瓜大盗摆放糖果时不会把它初始化成赃物(供货流程只对 12 个基础鞋袜 id 调用 StolenHelper.InitStolenItem),所以糖果不背赃物标记'
    source: '据 DailyWearKitchen/Visitors.cs:549-553'
sources:
  - source: '南瓜大盗供货(据 DailyWearKitchen/Visitors.cs:537-541、577-582)'
    detail: '万圣节档期的南瓜大盗到访时,柜台摆 10 份随机糖果(槽位不够时减少)和 1 个万圣节枕头;槽位里不是糖果的会被换成随机糖果'
    probability: '南瓜大盗只在电脑本地 10 月 26 日至 11 月 5 日出现,并且只是四种大盗外观中的一种(据 DailyWearKitchen/ThiefAppearance.cs:15-31);大盗本身在每周六、周日到访(据 DailyWearKitchen/Visitors.cs:193、DailyWearKitchen/Rules.cs:177-184)'
  - source: 'Latte 召唤(据 DailyWearKitchen/Effects.cs:58、DailyWearKitchen/Visitors.cs:332-341)'
    detail: '喝下 Latte 会叫来一名大盗;如果在万圣节档期,被叫来的也可能是南瓜大盗,同样会摆出糖果'
related:
  - 'dwk_pillow_halloween'
  - 'dwk_latte'
  - 'dwk_pillow_blind_box'
  - 'dwk_oil'
notes: '另有 23 种同系列糖果, 数据相同。这 24 种糖果共用同一套定义(名字与 id 见 DailyWearKitchen/Halloween.cs:10-18),价格、尺寸、食物值完全一致,区别只在名字与贴图。南瓜大盗只在万圣节档期出现,错过档期就只能等他下一次来;普通丝袜大盗的货单里没有糖果(据 DailyWearKitchen/Visitors.cs:516-541)。'
---
