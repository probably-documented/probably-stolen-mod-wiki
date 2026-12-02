---
item_id: 'dwk_clothing_ruqun'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'drag-target'
    text: '拖到普通枕头上组装成 [[dwk_pillow_ruqun]]：普通枕头保持原位与占格，这件襦裙被消耗'
    source: '据 DailyWearKitchen/PillowExpansion.cs:285-357；DailyWearKitchen/PillowData.cs:41、116'
  - type: 'display'
    text: '收进展开的折叠衣柜里当枕头套展示；柜内允许衣物互相重叠，按所在列排前后'
    source: '据 DailyWearKitchen/Wardrobes.cs:645-708；DailyWearKitchen/WardrobeStorage.cs:7-19'
sources:
  - source: '枕头盲盒'
    detail: '普通档位（成品枕头 5%）：盲盒 60% 出衣物，再从 11 件普通档里按 80% 抽一件'
    probability: '每个盲盒约 4.36%（60%×80%÷11，据 DailyWearKitchen/PillowRules.cs:7-17；DailyWearKitchen/PillowExpansion.cs:379-390）'
  - source: '丝袜大盗供货'
    detail: '每周六、周日到店时固定带 2 个枕头盲盒，与其他货品一起随机摆位'
    probability: '每次到访 2 个盲盒（据 DailyWearKitchen/Visitors.cs:533；DailyWearKitchen/Rules.cs:177-184）'
  - source: '沈绮罗夜间店铺'
    detail: '夜间店铺固定上架 2 个枕头盲盒'
    probability: '每次开店 2 个（据 DailyWearKitchen/QiluoShop.cs:181-182）'
related:
  - 'dwk_pillow_ruqun'
  - 'dwk_pillow_plain'
  - 'dwk_pillow_blind_box'
  - 'dwk_clothing_miko'
notes: '普通档，做成枕头后当天给 5% 的精力充沛；它是本批八件枕头套里唯一走传统服饰路线的普通档（据 DailyWearKitchen/PillowData.cs:41、85、116）。'
---
