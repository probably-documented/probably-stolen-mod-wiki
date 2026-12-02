---
item_id: 'dwk_pillow_lace_sleepwear'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'use'
    text: '右键「使用」消耗 1 件，在下一次开门时变成当天的「精力充沛」：购买价格降低 5%、售卖收益提高 5%；当天再用别的枕头只取更高的一档，关门即清零'
    source: '据 DailyWearKitchen/PillowExpansion.cs:140-179、479-496；DailyWearKitchen/PillowRules.cs:19-27'
  - type: 'process'
    text: '拖上任意卷纸可换出碳酸代乳：每次消耗 1 份卷纸、枕头保留，卫生纸产 2 份、厨房卷纸产 4 份'
    source: '据 DailyWearKitchen/Crafting.cs:199-222、327-335'
  - type: 'limit'
    text: '必须是自己持有、且不在交易界面锁定状态的枕头才能使用；这一次使用会把枕头用掉'
    source: '据 DailyWearKitchen/PillowExpansion.cs:128-149'
sources:
  - source: '组装'
    detail: '用 [[dwk_clothing_lace_sleepwear]] 拖到普通枕头 [[dwk_pillow_plain]] 上组装而成：衣物被消耗，枕头留在原位置并沿用它的占格'
    probability: '普通枕头每个盲盒 60%，对应枕头套每盒约 4.36%，要凑齐两件（据 DailyWearKitchen/PillowExpansion.cs:285-357；DailyWearKitchen/PillowData.cs:76-78、113）'
  - source: '枕头盲盒'
    detail: '枕头套只能从枕头盲盒里开出；盲盒由丝袜大盗每次到访带 2 个、沈绮罗的绮罗夜铺每次开店上架 2 个'
    probability: '每个盲盒 60% 出一件枕头套，标准池 11 件均分 80% 的档位（据 DailyWearKitchen/Visitors.cs:533；DailyWearKitchen/QiluoShop.cs:181-182；DailyWearKitchen/PillowRules.cs:7-17）'
related:
  - 'dwk_clothing_lace_sleepwear'
  - 'dwk_pillow_plain'
  - 'dwk_pillow_blind_box'
  - 'dwk_wardrobe'
notes: '数据写的是「增加 5% 交易收益」，代码实际同时把购买价压低 5%（据 DailyWearKitchen/PillowExpansion.cs:167）。它属于盲盒的标准池，单件约 4.36%。'
---
