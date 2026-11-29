---
item_id: 'gw_gun_ar15'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '治安部芯片加 M16A1 升阶：单件工作量 115，材料是治安部武器零件 1、高精组件 1；旧枪上的配件要先卸下，成品继承旧枪状态。'
    source: '据 GunsContent.cs:501-507、MachineRecipes.cs:187-199、MachineController.cs:603-636'
  - type: 'use'
    text: '五个具名槽与三个特殊槽齐全；弹匣收 5.56 标准匣与加长匣，枪身说明会自动写出这两个匣名。'
    source: '据 GunItems.cs:139-141、GunItems.cs:158-177、MagContent.cs:145'
  - type: 'sell'
    text: '物品建好即可出售；代理人每 7 天余 2 固定到访，按 WEAPON/FIREARM 收购，预算 800 + 天数×20。'
    source: '据 GunItems.cs:285-306、Suppliers.cs:543-554、Suppliers.cs:532'
  - type: 'order'
    text: '枪械订单按档判定时被算进第三档，报酬不低于市场价 70%（三档及以上 85%）。'
    source: '据 OrderTierCompatPatch.cs:20-32、GunOrderValueFloorPatch.cs:13-40'
sources:
  - source: '治安部武器盲盒'
    detail: '从盲盒池子的 12 把枪里按权重抽，AR-15 权重 5（池内合计 102.9）；盲盒只在有枪证的玩家店里由治安部军需官上架，黑市军火贩子也会带（据 CratesContent.cs:110-124、Suppliers.cs:200-212、Suppliers.cs:252-282）。'
    probability: '单次权重 5/102.9，约 4.9%'
related:
  - 'gw_gun_m16a1'
  - 'gw_gun_m4a1'
  - 'gw_part_security'
  - 'gw_chip_security'
  - 'gw_mag_556'
notes: '价格 640、占 8×3；MIDLINE 系数 1.15，基础值威力 64、风格 55、可靠性 58、后坐 38、人机 54、精度 50、维修 52；违禁等级 3，治安部系没有免受限标签（据 GunsContent.cs:486-507、GunsContent.cs:1160-1164）。'
---
