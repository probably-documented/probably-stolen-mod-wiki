---
item_id: 'gw_gun_bfg9000'
mod: 'deep_space_armory'
usage:
  - type: 'use'
    text: '不是收集品，走现代枪流程：五个具名槽与三个特殊槽都能装；口径 990001（虚构能量）没有任何对应弹匣，弹匣槽实际装不进东西，枪身说明只写口径名。'
    source: '据 GunItems.cs:119-177、GunItems.cs:313-357、EarlyGunsContent.cs:387、CaliberNamePatch.cs:31'
  - type: 'sell'
    text: '可以摆柜台，也能卖给按 WEAPON/FIREARM 收购的代理人；但 3000 的标价远超代理人 800 + 天数×20 的起步预算，要等他攒够。'
    source: '据 GunItems.cs:285-306、Suppliers.cs:543-554、Suppliers.cs:532'
  - type: 'limit'
    text: '枪系为 null，任何芯片的机床配方表里都不会出现它，没有制造途径；违禁等级 3，也不在枪械订单第三档名单里。'
    source: '据 MachineRecipes.cs:39-46、MachineController.cs:1044-1068、EarlyGunsContent.cs:396、OrderTierCompatPatch.cs:20-32'
sources:
  - source: '黑市大武器箱'
    detail: '池子只有 8 把枪，BFG 9000 权重 0.4、权重合计 96.6，是箱子里最稀的一件；箱子由黑市军火贩子上架（据 CratesContent.cs:60-70、Suppliers.cs:252-282）。'
    probability: '单次权重 0.4/96.6，约 0.4%'
  - source: '枪械批发商'
    detail: '除 3 到 5 件古董外，另有 5% 概率额外带一把 BFG 9000，按原价 3000 摆上柜台（据 AntiqueTrade.cs:85-112）。'
    probability: '5%'
related:
  - 'gw_crate_black_large'
  - 'gw_gun_wa2000'
  - 'gw_gun_m110'
  - 'gw_crate_black_small'
notes: '价格 3000、占 7×3；HIGHEND 系数 1.25，基础威力 100（乘完夹回 100）、风格 96、精度 88、后坐 88、可靠性 60、人机 40、维修 24；违禁等级 3（据 EarlyGunsContent.cs:384-401、GunItems.cs:152-157）。'
---
