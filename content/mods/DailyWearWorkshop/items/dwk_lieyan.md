---
item_id: 'dwk_lieyan'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'use'
    text: '按食物处理，可以直接食用；辣味物质会刺激痛觉受体，描述里说它反倒很能提振食欲'
    source: '据 DailyWearKitchen/Plants.cs:181-188、DailyWearKitchen/Plants.cs:111'
  - type: 'craft'
    text: '用任意带刀刃标签的物品和它对拖，会把它切成「切开的辣椒」，这是冰火两仪眼配方里的辣椒位'
    source: '据 DailyWearKitchen/NewRecipes.cs:41、73-77；DailyWearKitchen/BrewingInterop.cs:26-33、78-83'
  - type: 'limit'
    text: '整颗不能直接进冰火两仪眼的配方，必须先切开；它也不能泡茶，泡茶杯只收回甘果和养生果'
    source: '据 DailyWearKitchen/NewRecipes.cs:73-88、DailyWearKitchen/Tea.cs:57-68'
sources:
  - source: '烈焰角植株收获'
    detail: '种下烈焰角种子后在水培箱里成熟收获，每次至少出 1 个'
    probability: '每次收获至少 1 个，数量随收获数增加（据 DailyWearKitchen/Plants.cs:219-222）'
  - source: '无直接购买渠道'
    detail: '沈绮罗的夜间店铺只卖种子，不卖已摘下的烈焰角'
    probability: '每次开店固定 5 包种子（据 DailyWearKitchen/QiluoShop.cs:173-176）'
related:
  - 'dwk_lieyan_seed'
  - 'dwk_cutpepper'
  - 'dwk_icefire'
  - 'dwk_oil'
notes: '它顶替的是辣椒位：切成切开的辣椒后再和风油精合成冰火两仪眼，后续才有初雪（据 DailyWearKitchen/NewRecipes.cs:41-88）。'
---
