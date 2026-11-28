---
item_id: 'dwk_clothing_formal'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'drag-target'
    text: '拖到普通枕头上组装成 [[dwk_pillow_formal]]：普通枕头留在原位、保持 3×3 占格，这件礼装被消耗，拆不回来'
    source: '据 DailyWearKitchen/PillowExpansion.cs:285-357；DailyWearKitchen/PillowData.cs:37、114'
  - type: 'display'
    text: '放进展开的折叠衣柜当枕头套陈列；柜内衣物之间允许互相覆盖叠放，按左边界排前后层'
    source: '据 DailyWearKitchen/Wardrobes.cs:645-708；DailyWearKitchen/WardrobeStorage.cs:7-19'
sources:
  - source: '枕头盲盒'
    detail: '本件属高档档位（做成的枕头给 10%）：盲盒先按 60% 决定出衣物，再以 20% 落进 5 件高档里随机一件'
    probability: '每个盲盒约 2.4%（据 DailyWearKitchen/PillowRules.cs:7-17；DailyWearKitchen/PillowExpansion.cs:379-390；DailyWearKitchen/PillowData.cs:143-150）'
  - source: '丝袜大盗供货'
    detail: '每周六、周日到店，柜台上固定有 2 个枕头盲盒与其他货品一起随机排序；用 Latte 也能把它直接叫来'
    probability: '每次到访 2 个盲盒（据 DailyWearKitchen/Visitors.cs:533；DailyWearKitchen/Rules.cs:177-184）'
  - source: '沈绮罗夜间店铺'
    detail: '夜间开张时固定上架 2 个枕头盲盒'
    probability: '每次开店 2 个（据 DailyWearKitchen/QiluoShop.cs:181-182）'
related:
  - 'dwk_pillow_formal'
  - 'dwk_pillow_plain'
  - 'dwk_pillow_blind_box'
  - 'dwk_clothing_green_formal'
notes: '档位由成品枕头的增益决定，不看价格：它和宝石吊坠同为 150，宝石却落在普通档（据 DailyWearKitchen/PillowData.cs:37、49、143-150）。'
---
