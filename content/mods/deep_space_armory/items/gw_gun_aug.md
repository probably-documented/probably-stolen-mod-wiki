---
item_id: 'gw_gun_aug'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '治安部芯片直接出枪，没有旧枪要求：单件工作量 140，材料是金属锭 4、高精组件 2、集成电路 2，是本批里材料最重的一条。'
    source: '据 GunsContent.cs:729-736、MachineRecipes.cs:39-46'
  - type: 'use'
    text: '五个具名槽与三个特殊槽齐全；5.56 标准匣与加长匣都能装，说明文字按口径自动写出匣名。'
    source: '据 GunItems.cs:139-141、GunItems.cs:158-177、MagContent.cs:145'
  - type: 'sell'
    text: '建好即可出售；代理人的收购列表含 WEAPON 与 FIREARM，预算 800 + 天数×20，单价 1160 通常要等他攒几天预算。'
    source: '据 GunItems.cs:285-306、Suppliers.cs:543-554、Suppliers.cs:532'
  - type: 'order'
    text: '枪械订单按档判定时算第三档，报酬下限是市场价 70%，三档及以上 85%。'
    source: '据 OrderTierCompatPatch.cs:20-32、GunOrderValueFloorPatch.cs:13-40'
sources:
  - source: '治安部武器盲盒'
    detail: '从盲盒池子的 12 把枪里按权重抽，AUG 权重 0.8（池内合计 102.9），是箱子里最稀的一档；盲盒由治安部军需官上架（没枪证时不上架），黑市军火贩子也会带（据 CratesContent.cs:110-124、Suppliers.cs:200-212、Suppliers.cs:252-282）。'
    probability: '单次权重 0.8/102.9，约 0.8%'
related:
  - 'gw_gun_ar15'
  - 'gw_gun_famas'
  - 'gw_part_precision'
  - 'gw_chip_security'
  - 'gw_mag_556'
notes: '价格 1160、占 7×3；HIGHEND 系数 1.25，基础值威力 74、风格 66、可靠性 66、后坐 29、人机 60、精度 52、维修 52；违禁等级 3（据 GunsContent.cs:714-736）。'
---
