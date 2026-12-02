---
item_id: 'gw_gun_ak12'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '在便携数控机床里插革命军芯片，把 AK105 放进旧枪格升阶成 AK12：单件工作量 130，材料是革命军武器零件 1、高精组件 1、集成电路 1；旧枪上的配件要先全部卸下，成品继承旧枪当前状态。'
    source: '据 GunsContent.cs:1044-1051、MachineRecipes.cs:187-199、MachineController.cs:603-636'
  - type: 'use'
    text: '开 5 个具名槽（枪托、导轨、弹匣、枪口、下挂）加 3 个特殊槽；弹匣槽收 5.45 弹匣与 5.45 加长弹匣，枪身说明里的弹匣提示按口径自动生成。'
    source: '据 GunItems.cs:139-141、GunItems.cs:158-177、GunItems.cs:313-357'
  - type: 'sell'
    text: '建物品时被设为可出售；代理人每 7 天（开店天数对 7 余 2）固定上门，收购列表含 WEAPON 与 FIREARM，预算 800 + 天数×20。'
    source: '据 GunItems.cs:285-306、Suppliers.cs:543-554、Suppliers.cs:532、Suppliers.cs:2704-2712'
  - type: 'order'
    text: '原版枪械订单按档判定时这把枪算第三档；订单报酬不会低于市场价的 70%，三档及以上按 85% 兜底。'
    source: '据 OrderTierCompatPatch.cs:20-32、GunOrderValueFloorPatch.cs:13-40'
sources:
  - source: '革命军武器盲盒'
    detail: '开箱抽枪时从盲盒池子的 14 把枪里按权重抽，AK12 权重 1.5，池内权重合计 122.2；抽几次 = 1 + 幸运/50（上限 3），取其中价值最高的一把。盲盒由革命军军需官每次到店必带一个，黑市军火贩子也会上架（据 CratesContent.cs:82-98、CrateItems.cs:255-303、Suppliers.cs:214-223）。'
    probability: '单次权重 1.5/122.2，约 1.2%'
related:
  - 'gw_gun_ak105'
  - 'gw_gun_ak74'
  - 'gw_part_rebel'
  - 'gw_chip_revolution'
  - 'gw_mag_545'
notes: '价格 850、占 8×3；HIGHEND 系数 1.25，源码基础值威力 68、风格 56、可靠性 62、后坐 36、人机 56、精度 50、维修 54；违禁等级 3，革命军系带 GW_NEVER_RESTRICTED_TAG，不受枪证限制（据 GunsContent.cs:1031-1051、GunsContent.cs:1160-1164、GunItems.cs:148-157）。'
---
