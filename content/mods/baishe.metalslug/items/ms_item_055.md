---
item_id: 'ms_item_055'
mod: 'baishe.metalslug'
usage:
  - type: 'drag-target'
    text: '拖进可改装载具的「军备 1」或「军备 2」槽就能装上, 给载具加 4 火力、8 风格, 同时占掉该车 1 点改装空间; 空间用满时装不进去, 取下配件会立刻重算五维'
    source: '据 MsVehicleParts.cs:66,88-95; MsVehicleSlots.cs:16-28,61-81; MsVehicleStats.cs:126-166'
  - type: 'sell'
    text: '按枪械出手: 英里·笠本、叛军士兵、托勒密士兵收 FIREARM, 摩登将军收 WEAPON; 它自身不在违禁品清单里, 摆柜台上不会被当走私货'
    source: '据 MsItemCatalog.cs:53; MsTradePolicy.cs:39,85-86,125-132,178'
  - type: 'showcase'
    text: '摆进展示柜, 柜面枪械类货值累计到 145 以上时, 来访者会以 60% 概率被换成军火买家(叛军士兵、托勒密士兵、摩登、艾伦), 不再纯随机'
    source: '据 MsVisits.cs:512,522,584-622,649-669'
sources:
  - source: '原版临时武器掉落表'
    detail: '注册进原生临时武器掉落表 makeshiftWeaponTable, 权重 0.8（据 MsSupply.cs:49-72,165-211）'
  - source: '相川姐妹商店'
    detail: '每次进店从 22 件载具配件里抽 6 件上架, 鼠枪在池内; 姐妹团聚全场 85 折, 留美失踪则加价 15%（据 MsSistersShop.cs:66-100,152-160; MsSistersShopLocation.cs:116-173）'
    probability: '单件约 6/22'
related:
  - 'ms_item_034'
  - 'ms_item_039'
  - 'ms_twin_machine_gun'
  - 'ms_vehicle_machine_gun'
  - 'ms_item_098'
notes: '价格 140, 占 2×2 格; 数据品类 WEAPON|FIREARM; 落地时会被补上 VEHICLE_MOD 类型和 MS_VEHICLE_PART 标签, 配件在军备槽里固定占 1 空间, 载具五维上限 100。(据 MsItemCatalog.cs:53; MsVehicleParts.cs:88-95; MsVehicleStats.cs:160-165)'
---
