---
item_id: 'dwk_clothing_green_formal'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'drag-target'
    text: '拖到普通枕头上组装成 [[dwk_pillow_green_formal]]：枕头保留原位置和 3×3 占格，衣物被消耗，组装不可逆'
    source: '据 DailyWearKitchen/PillowExpansion.cs:285-357；DailyWearKitchen/PillowData.cs:39、115'
  - type: 'display'
    text: '放进展开的折叠衣柜当枕头套陈列，多件衣物可在柜内互相覆盖叠放'
    source: '据 DailyWearKitchen/Wardrobes.cs:645-708；DailyWearKitchen/WardrobeStorage.cs:7-19'
sources:
  - source: '枕头盲盒'
    detail: '高档档位（成品枕头 10%）：盲盒 60% 出衣物，再从 5 件高档里按 20% 抽一件'
    probability: '每个盲盒约 2.4%（据 DailyWearKitchen/PillowRules.cs:7-17；DailyWearKitchen/PillowExpansion.cs:379-390；DailyWearKitchen/PillowData.cs:143-150）'
  - source: '丝袜大盗供货'
    detail: '每周六、周日的到访货架上固定夹着 2 个枕头盲盒；Latte 也可以把大盗直接叫来'
    probability: '每次到访 2 个盲盒（据 DailyWearKitchen/Visitors.cs:533；DailyWearKitchen/Rules.cs:177-184）'
  - source: '沈绮罗夜间店铺'
    detail: '夜间店铺每次开张固定卖 2 个枕头盲盒'
    probability: '每次开店 2 个（据 DailyWearKitchen/QiluoShop.cs:181-182）'
related:
  - 'dwk_pillow_green_formal'
  - 'dwk_pillow_plain'
  - 'dwk_pillow_blind_box'
  - 'dwk_clothing_formal'
notes: '与礼装同价同档，差别只在成品枕头的配色（据 DailyWearKitchen/PillowData.cs:39、82、115）。'
---
