---
item_id: 'dwk_clothing_purple_mood'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'drag-target'
    text: '拖到普通枕头上组装成 [[dwk_pillow_purple_mood]]：普通枕头保持位置和占格，这件情趣内衣被消耗'
    source: '据 DailyWearKitchen/PillowExpansion.cs:285-357；DailyWearKitchen/PillowData.cs:51、121'
  - type: 'display'
    text: '放进展开的折叠衣柜当枕头套陈列；柜内多件衣物允许互相覆盖叠放'
    source: '据 DailyWearKitchen/Wardrobes.cs:645-708；DailyWearKitchen/WardrobeStorage.cs:7-19'
sources:
  - source: '枕头盲盒'
    detail: '普通档位（成品枕头 5%）：盲盒 60% 出衣物，再按 80% 落进 11 件普通档随机一件'
    probability: '每个盲盒约 4.36%（60%×80%÷11，据 DailyWearKitchen/PillowRules.cs:7-17；DailyWearKitchen/PillowExpansion.cs:379-390）'
  - source: '丝袜大盗供货'
    detail: '每周六、周日到访，货架上固定 2 个枕头盲盒'
    probability: '每次到访 2 个盲盒（据 DailyWearKitchen/Visitors.cs:533；DailyWearKitchen/Rules.cs:177-184）'
  - source: '沈绮罗夜间店铺'
    detail: '夜间店铺固定卖 2 个枕头盲盒'
    probability: '每次开店 2 个（据 DailyWearKitchen/QiluoShop.cs:181-182）'
related:
  - 'dwk_pillow_purple_mood'
  - 'dwk_pillow_plain'
  - 'dwk_pillow_blind_box'
  - 'dwk_clothing_lace_sleepwear'
notes: '普通档；因为布料太少，做成枕头后的成品提示说绷得太紧、可能会影响睡眠（据 DailyWearKitchen/PillowData.cs:51、100）。'
---
