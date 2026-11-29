---
item_id: 'disasterday_lh_bandage'
mod: 'disaster_day'
usage:
  - type: 'use'
    text: '用法与效果完全沿用原版「止血绷带」：生成时直接复制那件物品，只换贴图、名字、价格与品类，本 mod 没给它另写效果，所以什么伤势能贴、止多少血都跟原版止血绷带一致'
    source: '据 DisasterDayItems.cs:152, :264-284'
  - type: 'sell'
    text: '标价 450，同时登记医疗与奢侈品，再挂上自定义品类「管制品」（界面显示成「管制品」三个字）；带灯塔生物研究中心的厂商标记'
    source: '据 DisasterDayItems.cs:152, :276-282, DisasterDay_TypeName_Patch.cs:9-12, zh.csv:229'
  - type: 'limit'
    text: '不是常备货：灯塔声望 ≥100 时，卖家那次来访才另掷 50%，再从四件管制品里随机抽一件摆上桌，抽到它有四分之一机会'
    source: '据 DisasterDayItems.cs:90, DisasterDayLighthouseVisitors.cs:135-139'
sources:
  - source: '灯塔卖家的管制品'
    detail: '灯塔声望 ≥60 后卖家每 7 天最多来一次，桌上先摆 3-6 件常规货（蓝血袋、黑针、真品注射剂）；声望 ≥100 时这次来访再掷 50%，从不知名的血液、灯塔强效药、灯塔水母皮、纯水配给四件里抽一件追加（据 DisasterDayLighthouseVisitors.cs:10, :34-49, :116-145, zh.csv:260-262）'
    probability: '来访时 50%，再过四选一'
related:
  - 'disasterday_lh_antibiotic'
  - 'disasterday_lh_water_ration'
  - 'disasterday_unknown_blood'
  - 'disasterday_lighthouse_med_box'
notes: '价格 450，占 1×2 格；本批管制品里最贵的一件，四件共用同一条投放规则。它本身不带危害等级，摆在柜台上不会像两只看箱子那样招来军队（据 DisasterDayItems.cs:97-121, :152）。'
---
