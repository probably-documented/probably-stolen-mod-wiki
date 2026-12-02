---
item_id: 'dwk_clothing_sportswear'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'drag-target'
    text: '拖到普通枕头上组装成 [[dwk_pillow_sportswear]]：枕头留在原格，这件运动衣被消耗'
    source: '据 DailyWearKitchen/PillowExpansion.cs:285-357；DailyWearKitchen/PillowData.cs:47、119'
  - type: 'display'
    text: '送进展开的折叠衣柜当枕头套陈列，柜内的衣物层允许互相覆盖'
    source: '据 DailyWearKitchen/Wardrobes.cs:645-708；DailyWearKitchen/WardrobeStorage.cs:7-19'
sources:
  - source: '枕头盲盒'
    detail: '普通档位（成品枕头 5%）：盲盒 60% 出衣物，再按 80% 落进 11 件普通档随机一件'
    probability: '每个盲盒约 4.36%（60%×80%÷11，据 DailyWearKitchen/PillowRules.cs:7-17；DailyWearKitchen/PillowExpansion.cs:379-390）'
  - source: '丝袜大盗供货'
    detail: '每周六、周日到店，固定带 2 个枕头盲盒'
    probability: '每次到访 2 个盲盒（据 DailyWearKitchen/Visitors.cs:533；DailyWearKitchen/Rules.cs:177-184）'
  - source: '沈绮罗夜间店铺'
    detail: '夜间店铺固定卖 2 个枕头盲盒'
    probability: '每次开店 2 个（据 DailyWearKitchen/QiluoShop.cs:181-182）'
related:
  - 'dwk_pillow_sportswear'
  - 'dwk_pillow_plain'
  - 'dwk_pillow_blind_box'
  - 'dwk_clothing_sleepwear'
notes: '普通档；它内衬的软支撑在成品枕头里会被写成「更能托起头颈」（据 DailyWearKitchen/PillowData.cs:47、94）。'
---
