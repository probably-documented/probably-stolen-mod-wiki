---
item_id: 'dwk_pillow_white'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'use'
    text: '右键「使用」消耗 1 个，在下一次开门时变成当天的「精力充沛」：购买价格降低 5%、售卖收益提高 5%；当天再用别的枕头只取更高的一档，关门即清零'
    source: '据 DailyWearKitchen/PillowExpansion.cs:140-179、479-496；DailyWearKitchen/PillowRules.cs:19-27'
  - type: 'process'
    text: '拖上任意卷纸可换碳酸代乳：每次消耗 1 个卷纸、枕头保留，卫生纸产 2 份、厨房卷纸产 4 份'
    source: '据 DailyWearKitchen/Crafting.cs:200-219、327-335；DailyWearKitchen/Guide.cs:5'
  - type: 'limit'
    text: '必须是自己持有、且不在交易界面锁定状态的枕头才能使用；使用是一次性的，用完这只枕头就没了'
    source: '据 DailyWearKitchen/PillowExpansion.cs:128-149'
sources:
  - source: '组装'
    detail: '由普通枕头加 [[dwk_clothing_white]] 拖拽组装而成：衣物被消耗，枕头保留原位置'
    probability: '材料要凑齐两件：普通枕头每盒 60%，白色枕头套每个盲盒约 4.36%（据 DailyWearKitchen/PillowExpansion.cs:285-357；DailyWearKitchen/PillowData.cs:106）'
  - source: '盲盒里的普通枕头与枕头套'
    detail: '两者都靠枕头盲盒产出，盲盒来自丝袜大盗每周六、周日的货架（每次 2 个）和沈绮罗夜间店铺（每次 2 个）'
    probability: '每次大盗到访或夜间开店各 2 个盲盒（据 DailyWearKitchen/Visitors.cs:533；DailyWearKitchen/QiluoShop.cs:181-182）'
related:
  - 'dwk_clothing_white'
  - 'dwk_pillow_plain'
  - 'dwk_pillow_blind_box'
  - 'dwk_wardrobe'
notes: '数据说「增加 5% 交易收益」，代码实际同时压低购买价、抬高售卖价（据 DailyWearKitchen/PillowExpansion.cs:167；DailyWearKitchen/PillowRules.cs:19-27）。'
---
