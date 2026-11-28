---
item_id: 'dwk_pillow_cheerleader'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'use'
    text: '右键「使用」消耗 1 件，在下一次开门时变成当天的「精力充沛」：购买价格降低 10%、售卖收益提高 10%；当天再用别的枕头只取更高的一档，关门即清零'
    source: '据 DailyWearKitchen/PillowExpansion.cs:140-179、479-496；DailyWearKitchen/PillowRules.cs:19-27'
  - type: 'process'
    text: '拖上任意卷纸可换出碳酸代乳：每次消耗 1 份卷纸、枕头保留，卫生纸产 2 份、厨房卷纸产 4 份'
    source: '据 DailyWearKitchen/Crafting.cs:199-222、327-335'
  - type: 'display'
    text: '收进展开的折叠衣柜可以当收藏摆放；它不参与衣物叠层，按正常占格放置，柜里的衣物仍能互相重叠'
    source: '据 DailyWearKitchen/Wardrobes.cs:245-280、497-542、645-708'
sources:
  - source: '组装'
    detail: '用 [[dwk_clothing_cheerleader]] 拖到普通枕头 [[dwk_pillow_plain]] 上组装而成：衣物被消耗，枕头留在原位置并沿用它的占格'
    probability: '普通枕头每个盲盒 60%，对应枕头套每盒约 2.4%，要凑齐两件（据 DailyWearKitchen/PillowExpansion.cs:285-357；DailyWearKitchen/PillowData.cs:73-75、112）'
  - source: '枕头盲盒'
    detail: '枕头套只能从枕头盲盒里开出；盲盒由丝袜大盗每次到访带 2 个、沈绮罗的绮罗夜铺每次开店上架 2 个'
    probability: '每个盲盒 60% 出一件枕头套，其中 20% 落进 5 件的高档池（据 DailyWearKitchen/Visitors.cs:533；DailyWearKitchen/QiluoShop.cs:181-182；DailyWearKitchen/PillowRules.cs:7-17）'
related:
  - 'dwk_clothing_cheerleader'
  - 'dwk_pillow_plain'
  - 'dwk_pillow_blind_box'
  - 'dwk_wardrobe'
notes: '数据写的是「增加 10% 交易收益」，代码实际同时把购买价压低 10%。它是高档枕头之一，在盲盒里和高档池的另外 4 件分摊 20% 的档位，单件约 2.4%（据 DailyWearKitchen/PillowExpansion.cs:167；DailyWearKitchen/PillowRules.cs:7-17、143-150）。'
---
