---
item_id: 'disasterday_lh_antibiotic'
mod: 'disaster_day'
usage:
  - type: 'use'
    text: '药效沿用原版「吞噬霉素药片」：生成时直接复制那颗药，只换贴图、名字、价格与品类，所以怎么吃、治什么都跟原版一样；描述里说一颗就能让烧了好几天的人隔天下床'
    source: '据 DisasterDayItems.cs:151, :264-284, zh.csv:474-475'
  - type: 'sell'
    text: '标价 120，医疗兼奢侈品，另登记自定义品类「管制品」，界面里显示成「管制品」三个字；带灯塔厂商标记'
    source: '据 DisasterDayItems.cs:151, :282, DisasterDay_TypeName_Patch.cs:5-16, zh.csv:229'
  - type: 'limit'
    text: '不是常备货：只有灯塔声望 ≥100 时，随灯塔卖家那次来访掷 50%，再从四种管制品里随机抽一件摆出来'
    source: '据 DisasterDayLighthouseVisitors.cs:37-52, :116-145'
sources:
  - source: '灯塔卖家的货'
    detail: '灯塔声望 ≥60 后每 7 天最多来一次，摆 3-7 件货（蓝血袋、黑市注射剂、真品注射剂）；声望 ≥100 时另掷 50% 追加一件四种管制品中的随机一件（据 DisasterDayLighthouseVisitors.cs:34, :37-52, :116-145, zh.csv:260-262）'
    probability: '来访时 50%，再过四种随机'
related:
  - 'disasterday_lh_bandage'
  - 'disasterday_lh_water_ration'
  - 'disasterday_unknown_blood'
  - 'disasterday_asimov'
notes: '价格 120，占 1×1 格；管制品与灯塔水母皮、纯水配给、不知名的血液同属一批，危害等级判定只认两只箱子，所以它摆上柜台不会招来搜查（据 DisasterDayItems.cs:90, :105-121, :151）。'
---
