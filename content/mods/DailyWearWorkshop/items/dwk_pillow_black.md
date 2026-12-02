---
item_id: 'dwk_pillow_black'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'use'
    text: '右键「使用」消耗 1 个，下一次开门起当天「精力充沛」：购买价格降低 5%、售卖收益提高 5%；同日再用别的枕头只取最高一档，关门后失效'
    source: '据 DailyWearKitchen/PillowExpansion.cs:140-179、479-496；DailyWearKitchen/PillowRules.cs:19-27'
  - type: 'process'
    text: '拖上任意卷纸可换碳酸代乳：卷纸每次消耗 1 个、枕头保留；卫生纸产 2 份、厨房卷纸产 4 份'
    source: '据 DailyWearKitchen/Crafting.cs:200-219、327-335；DailyWearKitchen/Guide.cs:5'
  - type: 'limit'
    text: '使用会消耗手上这一只枕头，且要求它已经归自己所有、不在交易界面锁定'
    source: '据 DailyWearKitchen/PillowExpansion.cs:128-149'
sources:
  - source: '组装'
    detail: '由普通枕头加 [[dwk_clothing_black]] 拖拽组装而成：衣物被消耗，枕头保留原位置'
    probability: '普通枕头每盒 60%，黑衣枕头套属普通档、每个盲盒约 4.36%（据 DailyWearKitchen/PillowExpansion.cs:285-357；DailyWearKitchen/PillowData.cs:110）'
  - source: '盲盒里的普通枕头与枕头套'
    detail: '原料都来自枕头盲盒：丝袜大盗每周六、周日到访带 2 个，沈绮罗夜间店铺每次 2 个'
    probability: '每次到访或开店各 2 个（据 DailyWearKitchen/Visitors.cs:533；DailyWearKitchen/QiluoShop.cs:181-182）'
related:
  - 'dwk_clothing_black'
  - 'dwk_pillow_plain'
  - 'dwk_pillow_blind_box'
  - 'dwk_pillow_red_cherry'
notes: '普通档、成品 300；同一套里黑衣、红樱、蕾丝睡衣、肚兜枕头都是 5%（据 DailyWearKitchen/PillowData.cs:67-78、143-150）。'
---
