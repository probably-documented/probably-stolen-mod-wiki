---
item_id: 'sign_adult_goods'
mod: probably_adult_goods
title: ''
usage:
  - type: 'showcase'
    text: '摆进展示柜:展示柜的来访预测里会加入一名成人用品供货商、黑市皮条客或上层区代购,权重 75;具体是谁按店铺声望抽。'
    source: '据 Patch_ShowcasePrediction.cs:11-15、ShowcaseClients.cs:112-150'
  - type: 'buy'
    text: '首次摆放发明家库存时,如果店里还没有灯牌,前台会自动上架一块,可以直接买下;它被登记为展示柜特殊物品,类型是成人用品。'
    source: '据 ShowcaseClients.cs:45-52、ItemRegistry.cs:80-90'
  - type: 'sell'
    text: '本身带成人用品类型、价值 150,可以卖给成人用品买家;但它不属于任何品类,上限主要看买家是否收成人用品。'
    source: '据 ItemRegistry.cs:85-87、ShowcaseClients.cs:301'
sources:
  - source: '自动上架'
    detail: '只要触发过一次发明家库存摆放,店里没有灯牌就会补一块;这是源码里唯一见到它的来路,拾荒表和商人进货表里都没有它。'
    probability: '每次摆放库存时若缺灯牌就补一块(据 ShowcaseClients.cs:45-52、catalog.csv 无该条目)'
related:
  - 'dragon_collection_case'
  - 'dragon_display_case'
  - 'box_condom_001'
  - 'electric_dildo'
notes: '价格 150、2×2;没有品类标签,只带成人用品类型和展示柜特殊物品标记(据 ItemRegistry.cs:80-90、物品标签价格.csv 无该行)。灯牌只是招客开关,摆一块就够,重复摆放没有额外效果(据 ShowcaseClients.cs:49-52、ShowcaseClients.cs:9、112-150)。'
---
