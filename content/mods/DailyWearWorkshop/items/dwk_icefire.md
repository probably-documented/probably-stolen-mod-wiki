---
item_id: 'dwk_icefire'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'craft'
    text: '把它和任意鞋袜（46 件鞋袜任意一件）或任意搅拌杵对拖，会合成初雪，冰火两仪眼和另一件材料都被消耗'
    source: '据 DailyWearKitchen/NewRecipes.cs:22-33、35-50、78-88、据 README 合成列表'
  - type: 'use'
    text: '合成初雪的同时会立刻进入重伤：伤口等级至少 10、变为不稳定且是新伤；泡过茶拿到「气定神闲」时可以免疫这一次重伤'
    source: '据 DailyWearKitchen/NewRecipes.cs:125-133、DailyWearKitchen/SnowInjury.cs:48-67'
  - type: 'craft'
    text: '信用点少于 2 时只产出 1 瓶初雪且不扣信用点；信用点不少于 2 时扣 2 点，可能一次产出 2 瓶初雪'
    source: '据 DailyWearKitchen/NewRecipes.cs:104-132、DailyWearKitchen/MysteryRules.cs:21-41'
sources:
  - source: '切开的辣椒配风油精'
    detail: '把切开的辣椒和风油精对拖合成，材料各消耗一份；这是唯一来源'
    probability: '每次合成固定产出 1 个（据 DailyWearKitchen/NewRecipes.cs:41、84-95、119-123）'
related:
  - 'dwk_cutpepper'
  - 'dwk_oil'
  - 'dwk_firstsnow'
  - 'dw_sock_0'
  - 'dwk_stick'
notes: '数据里的描述写「使用后进入重伤」，实际触发点是拿它合成初雪那一步，不是单独点使用（据 DailyWearKitchen/NewRecipes.cs:125-133、DailyWearKitchen/Rules.cs:60-76）。'
---
