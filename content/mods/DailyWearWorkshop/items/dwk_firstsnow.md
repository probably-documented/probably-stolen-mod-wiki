---
item_id: 'dwk_firstsnow'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'craft'
    text: '把冰火两仪眼和任意鞋袜或任意搅拌杵对拖合成；合成过程会进入重伤，泡茶拿到「气定神闲」可免疫'
    source: '据 DailyWearKitchen/NewRecipes.cs:78-88、125-133、DailyWearKitchen/SnowInjury.cs:48-67'
  - type: 'use'
    text: '柜台前有顾客时使用，获得「贤者模式」：当前这位顾客的售卖收益 +100%；同一位顾客身上不重复叠加，第二次使用不消耗'
    source: '据 DailyWearKitchen/Effects.cs:73-86、DailyWearKitchen/Bootstrap.cs:495'
  - type: 'process'
    text: '它同时是一瓶酒：带酒容器标签、可陈化 3 次、基础酒质 6 分，可以放进酒架按酒类规则陈放'
    source: '据 DailyWearKitchen/FirstSnowWine.cs:8-17、64-70'
sources:
  - source: '冰火两仪眼合成'
    detail: '冰火两仪眼 + 任意鞋袜或搅拌杵；信用点不少于 2 时扣 2 点并可能一次出 2 瓶'
    probability: '每次合成固定 1 瓶，信用点充足时产量翻倍（据 DailyWearKitchen/NewRecipes.cs:104-132、DailyWearKitchen/MysteryRules.cs:21-41）'
related:
  - 'dwk_icefire'
  - 'dw_sock_0'
  - 'dwk_stick'
  - 'dwk_snow'
  - 'dwk_porridge'
  - 'dwk_latte'
notes: '运行时代码把基础价值设为 317，数据里的 555 来自 Catalog 定义；陈化出极品年份且单价不低于 555 时还会再减 238（据 DailyWearKitchen/FirstSnowWine.cs:11、49-62）。'
---
