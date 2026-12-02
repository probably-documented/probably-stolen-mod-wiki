---
item_id: 'dwk_pillow_plain'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'drag-target'
    text: '把它拖到任意一件枕头套（衣物）上，就变成对应的成品枕头；底座必须单独一件，堆叠数大于 1 时会提示「材料暂时无法组装，请单独摆放一个普通枕头」'
    source: '据 DailyWearKitchen/PillowExpansion.cs:285-357'
  - type: 'process'
    text: '拖上任意卷纸可换出碳酸代乳：每次消耗 1 个卷纸、枕头保留，卫生纸一次产 2 份、厨房卷纸产 4 份'
    source: '据 DailyWearKitchen/Crafting.cs:200-219、327-335；DailyWearKitchen/Guide.cs:5'
  - type: 'limit'
    text: '本身没有任何增益，右键「使用」不会生效；它只是成品枕头的底座和卷纸换碳酸代乳的受体'
    source: '据 DailyWearKitchen/PillowExpansion.cs:111-138；DailyWearKitchen/PillowData.cs:53'
sources:
  - source: '枕头盲盒'
    detail: '每盒按 60% 附带 1 个普通枕头；另有 30% 只出衣物、10% 空盒什么都不给'
    probability: '60%（据 DailyWearKitchen/PillowRules.cs:7-17；DailyWearKitchen/PillowExpansion.cs:376-405）'
  - source: '丝袜大盗供货'
    detail: '每周六、周日到店，柜台上固定 2 个枕头盲盒，与鞋袜等货品一起随机排序'
    probability: '每次到访 2 个盲盒（据 DailyWearKitchen/Visitors.cs:533；DailyWearKitchen/Rules.cs:177-184）'
  - source: '沈绮罗夜间店铺'
    detail: '夜间开店时固定上架 2 个枕头盲盒'
    probability: '每次开店 2 个（据 DailyWearKitchen/QiluoShop.cs:181-182）'
related:
  - 'dwk_pillow_blind_box'
  - 'dwk_wardrobe'
  - 'dwk_pillow_white'
  - 'dwk_clothing_formal'
notes: '组装时普通枕头留在原位置、沿用原有占格，只有衣物那一件被消耗（据 DailyWearKitchen/PillowExpansion.cs:302-357）。'
---
