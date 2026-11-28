---
item_id: 'dwk_exhibition_key'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'use'
    text: '双击左键打开手办展览厅；它的默认使用方式被关掉了，右键使用不会生效'
    source: '据 DailyWearKitchen/DollViewer.cs:66-79、DailyWearKitchen/ExhibitionContent.cs:51-60'
  - type: 'process'
    text: '钥匙不消耗，可以反复开；同一个存档共用一个展厅，展厅里能摆放娃娃，也能花 5000 扩建一面墙，最多 5 面'
    source: '据 DailyWearKitchen/ExhibitionContent.cs:15、DailyWearKitchen/ExhibitionStore.cs:342-379'
  - type: 'limit'
    text: '展厅打不开时会提示「展厅暂时无法打开」，物品与已摆进度保持原样，钥匙不会丢'
    source: '据 DailyWearKitchen/ExhibitionContent.cs:72-88'
sources:
  - source: '沈绮罗夜间店铺'
    detail: '每次夜间开店都固定摆 1 把展览厅钥匙，价格 1000，是唯一的固定进货渠道'
    probability: '每次开店固定 1 把（据 DailyWearKitchen/QiluoShop.cs:193、DailyWearKitchen/ExhibitionContent.cs:90-93）'
  - source: '无其它进货渠道'
    detail: '日用品商人、丝袜大盗和垃圾场的货单里都没有它'
    probability: '只在夜间店铺上架（据 DailyWearKitchen/QiluoShop.cs:173-193）'
related:
  - 'dwk_doll_001'
  - 'dwk_wardrobe'
  - 'dwk_pillow_blind_box'
  - 'dwk_pillow_halloween'
notes: '钥匙本身不是收藏品，真正的展品是娃娃；展厅进度按存档记录，换存档就是另一个展厅（据 DailyWearKitchen/ExhibitionContent.cs:15、DailyWearKitchen/ExhibitionStore.cs:342-379）。'
---
