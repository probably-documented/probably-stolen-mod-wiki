---
item_id: 'dwk_oil'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'craft'
    text: '把风油精和切开的辣椒对拖，会合成冰火两仪眼；风油精是这道配方里固定的一半材料'
    source: '据 DailyWearKitchen/NewRecipes.cs:41、52-159、据 README 合成列表'
  - type: 'use'
    text: '它是日用品而不是消耗品，直接使用没有效果，也不能喝；作用只有参与合成和当商品卖出'
    source: '据 DailyWearKitchen/Rules.cs:60-76、DailyWearKitchen/Effects.cs:50-124'
sources:
  - source: '丝袜大盗供货'
    detail: '丝袜大盗每次到访都固定摆 5 瓶风油精，和鞋袜、咖啡豆、枕头盲盒一起上柜台；空间不够时会少摆'
    probability: '每次到访固定 5 瓶，不是随机（据 DailyWearKitchen/Visitors.cs:533、496-583）'
related:
  - 'dwk_cutpepper'
  - 'dwk_icefire'
  - 'dwk_firstsnow'
  - 'dwk_pillow_blind_box'
notes: '丝袜大盗只在周六、周日自动来访，或被 Latte 叫来；风油精被买光后，那段周末就做不出冰火两仪眼（据 DailyWearKitchen/Visitors.cs:239-240、332-341、496-583）。'
---
