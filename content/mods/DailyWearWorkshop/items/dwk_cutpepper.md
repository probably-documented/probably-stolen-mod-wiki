---
item_id: 'dwk_cutpepper'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'craft'
    text: '拿任意带刀刃标签（BLADE_ITEM_TAG）的刀具对辣椒类物品使用，会切出一只切开的辣椒；辣椒、烈焰角或酿酒扩展的辣椒都算'
    source: '据 DailyWearKitchen/NewRecipes.cs:13-20、35-50、73-77、DailyWearKitchen/BrewingInterop.cs:26-33'
  - type: 'craft'
    text: '把切开的辣椒和风油精对拖，会合成冰火两仪眼，两样材料各消耗一份'
    source: '据 DailyWearKitchen/NewRecipes.cs:41、52-159、据 README 合成列表'
  - type: 'use'
    text: '虽然品类是食物，但它不在可食用名单里，不能像 Latte 那样直接使用，只能当合成材料'
    source: '据 DailyWearKitchen/Rules.cs:60-76、DailyWearKitchen/Effects.cs:50-124'
sources:
  - source: '刀具切辣椒'
    detail: '对背包或桌上的辣椒使用刀具；切开的辣椒本身不掉落、不售卖，只能这样得到'
    probability: '每次切割固定产出 1 只（据 DailyWearKitchen/NewRecipes.cs:73-77、119-123）'
related:
  - 'dwk_oil'
  - 'dwk_icefire'
  - 'dwk_firstsnow'
  - 'dwk_lieyan'
notes: '数据里品类写作 FOOD，但 Rules.IsFood 只认雪花冰城、牛奶燕麦粥和 Latte，所以它没有使用效果（据 DailyWearKitchen/Rules.cs:60-76）。'
---
