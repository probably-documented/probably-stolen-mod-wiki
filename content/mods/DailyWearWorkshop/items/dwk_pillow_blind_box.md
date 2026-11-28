---
item_id: 'dwk_pillow_blind_box'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'use'
    text: '右键「使用」抽一次：10% 空盒、30% 只出 1 个普通枕头、30% 只出 1 件枕头套、30% 普通枕头与枕头套各 1 件'
    source: '据 DailyWearKitchen/PillowRules.cs:7-17；DailyWearKitchen/PillowExpansion.cs:376-405'
  - type: 'process'
    text: '抽中的枕头套先按档位分池：20% 落进 5 件的高档池、80% 落进 11 件的标准池，再在池内按掷点均分'
    source: '据 DailyWearKitchen/PillowRules.cs:7-17；DailyWearKitchen/PillowData.cs:143-150'
  - type: 'process'
    text: '第一次开盒时就把结果写进盒子；库存空间不足会连盒子和结果一起保留，同一只盒子再开还是那一份'
    source: '据 DailyWearKitchen/PillowExpansion.cs:378-390、406-434'
  - type: 'craft'
    text: '开出的枕头套要和普通枕头组装才会变成能用的成品枕头，单有衣物本身没有增益'
    source: '据 DailyWearKitchen/PillowExpansion.cs:285-357；DailyWearKitchen/PillowData.cs:106-121'
sources:
  - source: '丝袜大盗供货'
    detail: '每周六、周日到店，柜台上固定摆 2 个枕头盲盒，和鞋袜等货品一起随机排序'
    probability: '每次到访 2 个（据 DailyWearKitchen/Visitors.cs:533、239-243；DailyWearKitchen/Rules.cs:177-184）'
  - source: '绮罗夜铺'
    detail: '沈绮罗的夜间店铺每次开店固定上架 2 个枕头盲盒'
    probability: '每次开店 2 个（据 DailyWearKitchen/QiluoShop.cs:181-182）'
related:
  - 'dwk_pillow_plain'
  - 'dwk_pillow_red_cherry'
  - 'dwk_clothing_red_cherry'
  - 'dwk_wardrobe'
notes: '空盒只有 10%；60% 会附带普通枕头、60% 会出一件枕头套，两者重叠的 30% 是一起给（据 DailyWearKitchen/PillowRules.cs:7-17、DailyWearKitchen/PillowExpansion.cs:376-405）。盲盒售价 100、占 2×2。'
---
