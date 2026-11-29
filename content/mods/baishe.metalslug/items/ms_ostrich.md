---
item_id: 'ms_ostrich'
mod: 'baishe.metalslug'
usage:
  - type: 'use'
    text: 'T1 载具: 风格 45, 火力 15, 备装 15, 强化 10, 机动 95, 空间 3; 五个槽位齐全, 受空间限制最多装 3 件配件; 机动是全部载具里最高一档, 火力与强化则垫底'
    source: '据 MsVehicleStats.cs:65,102-166; MsVehicleSlots.cs:8-56'
  - type: 'sell'
    text: '黑市收车人按 VEHICLE 收整车, 预算 1200 + 0~400 + 天数×6; 也能交 T1 载具订单(获救俘虏, 300 信用点), 订单要火力 30, 备装 20, 强化 20, 机动 30, 前几项得靠配件补'
    source: '据 MsVanillaBuyers.cs:58-75,156-186; MsVehicleOrders.cs:115-121,200-207'
  - type: 'mod'
    text: 'vehicle 类进原版材料掉落表, T1 权重 0.2; 相川姐妹商店每次先抽 2 台 T1, 鸵鸟在池内, 折价或加价取决于姐妹状态'
    source: '据 MsSupply.cs:185-211; MsSistersShop.cs:66-100,152-160'
sources:
  - source: '原版材料掉落表'
    detail: 'vehicle 类挂 materialTable, 按档位给权重, T1 为 0.2 (据 MsSupply.cs:169,185-211; MsVehicleStats.cs:93-100)'
    probability: '权重 0.2'
  - source: '相川姐妹商店'
    detail: '每次进店从 T1 载具池抽 2 台, 池子含鸵鸟, 骆驼, 摩托, 步行机甲与蛞蝓机动平台 (据 MsSistersShop.cs:66-100)'
    probability: 'T1 池内抽 2 台'
related:
  - 'ms_camel'
  - 'ms_item_092'
  - 'ms_metal_crow'
  - 'ms_vehicle_machine_gun'
notes: '3×3 格, 价格 1600, 比同档 T1 贵出一大截; VEHICLE|MS; 基础五维合计偏低, 卖点只有 95 的机动 (据 MsItemCatalog.cs:91; MsVehicleStats.cs:65)。'
---
