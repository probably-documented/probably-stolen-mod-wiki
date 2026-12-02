---
item_id: 'gsx_gunsmith_guide'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '激活后读手册：书里固定 8 页，讲合同与报价、许可证与黑市资格、3D 打印、枪械等级与订单簿、开店头几天、夜间的维克丝、店铺设备、打印机扩展。'
    source: '据 GunsmithExpansion/Guide.cs:79-158、GunsmithExpansion/Guide.cs:286-293'
  - type: 'learn'
    text: '手册里写清了三级合同各自解锁什么：合同 I 卖打印机与精密配件，合同 II 卖哨兵、喇叭管、刺刀、武器箱，合同 III 卖大黄蜂、打桩机、远瞻、金色镶嵌与收藏家箱子。'
    source: '据 GunsmithExpansion/Guide.cs:91-99；zh.csv:216-218'
  - type: 'limit'
    text: '读书前会先问 HealthData.CanRead()，状态不允许时打不开；它同时挂 DOCUMENT、IMPORTANT 与 GUIDE_PAPER 三个标签，属于文件类物品。'
    source: '据 GunsmithExpansion/Guide.cs:311-329'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 0 的货，标价 40；你已拥有一本后她就不再挂这本，所以正常存档里只会买到一本（据 NightShop.cs:63、NightShop.cs:585）。'
  - source: '地下枪匠开局'
    detail: '选这个开局时后柜台直接放一本，和手枪框架、枪械零件、打印机、芯片、配件、弹药、零件箱一起（据 Perks.cs:66-87）。'
related:
  - 'gsx_commission_slip'
  - 'gsx_crate_weapon'
  - 'gsx_chip_five_seven'
  - 'gsx_vex_cat_1'
notes: '价值 30、占 2×3；DOCUMENT，可读，书页标题与正文都在 Guide.cs 的 Pages 表里；第 9 页“辛迪加装备”只在 ProbablyNuclear 集成打开时拼接，本版本该开关恒为 false，正常游戏里不会出现（据 Guide.cs:49-51、Guide.cs:150-158、Guide.cs:286-293、Guide.cs:311-329、ProbablyNuclear.cs:35）。'
---
