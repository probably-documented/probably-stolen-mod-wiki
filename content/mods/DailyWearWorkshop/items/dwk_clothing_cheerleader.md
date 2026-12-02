---
item_id: 'dwk_clothing_cheerleader'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'craft'
    text: '把拉拉队拖到普通枕头（dwk_pillow_plain）上组装，会变成拉拉队枕头；衣物被消耗，枕头保留'
    source: '据 DailyWearKitchen/PillowExpansion.cs:285-357、DailyWearKitchen/PillowData.cs:73-75、106-121'
  - type: 'process'
    text: '组装出的拉拉队枕头在第二天开门后生效：购买价格 -10%、售卖收益 +10%，只持续那一天；这是较高的一档增益'
    source: '据 DailyWearKitchen/PillowExpansion.cs:140-179、479-496、DailyWearKitchen/PillowRules.cs:19-27'
  - type: 'display'
    text: '放进展开的折叠衣柜可以收纳，也能当衣层展示；衣柜允许衣物之间互相重叠，按从左到右的层次前后排布，覆盖的格子数会改变衣柜外观'
    source: '据 DailyWearKitchen/Wardrobes.cs:568-601、645-708、DailyWearKitchen/PillowRules.cs:29-48'
sources:
  - source: '枕头盲盒'
    detail: '打开枕头盲盒时按掷骰结果可能开出内衣，高档衣物会优先从 10% 档里抽；盲盒由丝袜大盗每次到访固定带 2 个，沈绮罗的夜间店铺固定上架 2 个（据 DailyWearKitchen/PillowExpansion.cs:376-435、DailyWearKitchen/PillowRules.cs:7-17、DailyWearKitchen/Visitors.cs:533、DailyWearKitchen/QiluoShop.cs:181-182）'
    probability: '每个盲盒约 2.4%：先有 0.6 的概率进入衣物档，其中 0.2 走高档池、5 件均分（据 DailyWearKitchen/PillowRules.cs:7-17、DailyWearKitchen/PillowData.cs:143-150）'
related:
  - 'dwk_pillow_plain'
  - 'dwk_pillow_cheerleader'
  - 'dwk_pillow_blind_box'
  - 'dwk_wardrobe'
  - 'dwk_clothing_sportswear'
notes: '衣物本身不能直接使用，只能拿去和普通枕头组装，或放进衣柜展示（据 DailyWearKitchen/PillowExpansion.cs:111-126、DailyWearKitchen/Rules.cs:60-76）。'
---
