---
item_id: 'dwk_pillow_leopard'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'use'
    text: '右键「使用」消耗 1 个，下一次开门起当天「精力充沛」：购买价格降低 10%、售卖收益提高 10%；当天多次使用只保留最高一档，关门清零'
    source: '据 DailyWearKitchen/PillowExpansion.cs:140-179、479-496；DailyWearKitchen/PillowRules.cs:19-27'
  - type: 'process'
    text: '拖上任意卷纸可换碳酸代乳：卷纸每次消耗 1 个、枕头保留，卫生纸产 2 份、厨房卷纸产 4 份'
    source: '据 DailyWearKitchen/Crafting.cs:200-219、327-335；DailyWearKitchen/Guide.cs:5'
  - type: 'limit'
    text: '使用时手里这只枕头会被消耗掉，且必须已归自己所有、不在交易锁定状态'
    source: '据 DailyWearKitchen/PillowExpansion.cs:128-149'
sources:
  - source: '组装'
    detail: '由普通枕头加 [[dwk_clothing_leopard]] 拖拽组装而成，衣物被消耗、枕头留在原位'
    probability: '普通枕头每盒 60%，豹纹枕头套属高档、每个盲盒约 2.4%（据 DailyWearKitchen/PillowExpansion.cs:285-357；DailyWearKitchen/PillowData.cs:108、143-150）'
  - source: '盲盒里的普通枕头与枕头套'
    detail: '原料都来自枕头盲盒：丝袜大盗每周六、周日带 2 个，沈绮罗夜间店铺每次 2 个'
    probability: '每次到访或开店各 2 个（据 DailyWearKitchen/Visitors.cs:533；DailyWearKitchen/QiluoShop.cs:181-182）'
related:
  - 'dwk_clothing_leopard'
  - 'dwk_pillow_plain'
  - 'dwk_pillow_blind_box'
  - 'dwk_pillow_cheerleader'
notes: '本批里唯一 10% 的成品枕头之一；高档档位共 5 件：豹纹、拉拉队、礼装、绿色礼装、珍珠（据 DailyWearKitchen/PillowData.cs:143-150）。'
---
