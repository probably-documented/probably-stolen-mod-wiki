---
item_id: 'dwk_clothing_pearl'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'drag-target'
    text: '拖到普通枕头上组装成 [[dwk_pillow_pearl]]：枕头留在原位、保持占格，这件珍珠挂坠被消耗'
    source: '据 DailyWearKitchen/PillowExpansion.cs:285-357；DailyWearKitchen/PillowData.cs:49、120'
  - type: 'display'
    text: '放进展开的折叠衣柜当枕头套陈列，不消耗；柜内衣物可以叠在一起互相遮盖'
    source: '据 DailyWearKitchen/Wardrobes.cs:645-708；DailyWearKitchen/WardrobeStorage.cs:7-19'
sources:
  - source: '枕头盲盒'
    detail: '高档档位（成品枕头 10%）：盲盒 60% 出衣物，再从 5 件高档里按 20% 抽一件'
    probability: '每个盲盒约 2.4%（据 DailyWearKitchen/PillowRules.cs:7-17；DailyWearKitchen/PillowExpansion.cs:379-390；DailyWearKitchen/PillowData.cs:143-150）'
  - source: '丝袜大盗供货'
    detail: '每周六、周日到访时固定 2 个枕头盲盒；用 Latte 可提前把大盗叫来'
    probability: '每次到访 2 个盲盒（据 DailyWearKitchen/Visitors.cs:533；DailyWearKitchen/Rules.cs:177-184）'
  - source: '沈绮罗夜间店铺'
    detail: '夜间开店固定上架 2 个枕头盲盒'
    probability: '每次开店 2 个（据 DailyWearKitchen/QiluoShop.cs:181-182）'
related:
  - 'dwk_pillow_pearl'
  - 'dwk_pillow_plain'
  - 'dwk_pillow_blind_box'
  - 'dwk_clothing_gem'
notes: '同样是 150 的吊坠，珍珠在高档（成品 10%），宝石却在普通档（成品 5%），档位只由成品增益决定（据 DailyWearKitchen/PillowData.cs:49、58、143-150）。'
---
