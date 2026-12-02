---
item_id: 'dwk_clothing_miko'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'drag-target'
    text: '拖到普通枕头上组装成 [[dwk_pillow_miko]]：普通枕头保持原位置，这件巫女装被消耗'
    source: '据 DailyWearKitchen/PillowExpansion.cs:285-357；DailyWearKitchen/PillowData.cs:45、118'
  - type: 'display'
    text: '放进展开的折叠衣柜里当枕头套陈列，可与柜内其它衣物重叠叠放'
    source: '据 DailyWearKitchen/Wardrobes.cs:645-708；DailyWearKitchen/WardrobeStorage.cs:7-19'
sources:
  - source: '枕头盲盒'
    detail: '普通档位（成品枕头 5%）：盲盒 60% 出衣物，再按 80% 在 11 件普通档里随机一件'
    probability: '每个盲盒约 4.36%（60%×80%÷11，据 DailyWearKitchen/PillowRules.cs:7-17；DailyWearKitchen/PillowExpansion.cs:379-390）'
  - source: '丝袜大盗供货'
    detail: '每周六、周日来访时固定摆 2 个枕头盲盒；Latte 也能直接叫来大盗'
    probability: '每次到访 2 个盲盒（据 DailyWearKitchen/Visitors.cs:533；DailyWearKitchen/Rules.cs:177-184）'
  - source: '沈绮罗夜间店铺'
    detail: '夜间开店固定上架 2 个枕头盲盒'
    probability: '每次开店 2 个（据 DailyWearKitchen/QiluoShop.cs:181-182）'
related:
  - 'dwk_pillow_miko'
  - 'dwk_pillow_plain'
  - 'dwk_pillow_blind_box'
  - 'dwk_clothing_sleepwear'
notes: '普通档；描述把它算作睡衣的一类，成品枕头同样只给 5%（据 DailyWearKitchen/PillowData.cs:45、91、118）。'
---
