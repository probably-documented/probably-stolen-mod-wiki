---
item_id: 'dwk_pillow_gem'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'use'
    text: '右键「使用」消耗 1 个，下一次开门起当天「精力充沛」：购买价格降低 5%、售卖收益提高 5%；与其它枕头同日使用只取最高的一档，关门后失效'
    source: '据 DailyWearKitchen/PillowExpansion.cs:140-179、479-496；DailyWearKitchen/PillowRules.cs:19-27'
  - type: 'process'
    text: '拖上任意卷纸可换碳酸代乳：卷纸每次消耗 1 个，枕头保留；卫生纸产 2 份、厨房卷纸产 4 份'
    source: '据 DailyWearKitchen/Crafting.cs:200-219、327-335；DailyWearKitchen/Guide.cs:5'
sources:
  - source: '组装'
    detail: '由普通枕头加 [[dwk_clothing_gem]] 拖拽组装得到，衣物被消耗、枕头保留原格'
    probability: '普通枕头每盒 60%，宝石枕头套每个盲盒约 4.36%（60%×80%÷11）（据 DailyWearKitchen/PillowExpansion.cs:285-357；DailyWearKitchen/PillowData.cs:107）'
  - source: '盲盒里的普通枕头与枕头套'
    detail: '原料都出自枕头盲盒：丝袜大盗每周六、周日到访带 2 个，沈绮罗夜间店铺每次 2 个'
    probability: '每次到访或开店各 2 个（据 DailyWearKitchen/Visitors.cs:533；DailyWearKitchen/QiluoShop.cs:181-182）'
related:
  - 'dwk_clothing_gem'
  - 'dwk_pillow_plain'
  - 'dwk_pillow_blind_box'
  - 'dwk_pillow_pearl'
notes: '宝石吊坠和珍珠都卖 150，但宝石套做成枕头只有 5%，珍珠套是 10%（据 DailyWearKitchen/PillowData.cs:49、58、143-150）。'
---
