---
item_id: 'gw_charge_array'
mod: 'deep_space_armory'
usage:
  - type: 'use'
    text: '当容器打开：终端格只收已拥有的 gw_terminal，电池格只收带 power_source_item 标记且已拥有的电源；另有 12×8 的储存格与 8×8 的额外储存格，放进去的东西必须是自己拥有的。'
    source: '据 ChargeArray.cs:62-103'
  - type: 'limit'
    text: '充能功能没有实现：源码里没有充能循环，Repair 还会主动摘掉 MACHINE_RECHARGABLE_TAG，所以把电源放进电池格不会给任何物品充电。'
    source: '据 ChargeArray.cs:140-178'
  - type: 'process'
    text: '等级上限是 2；Upgrade 会按新等级重建成窗口、把套件价值加进箱价并销毁套件，但这个版本里 Upgrade 没有任何调用点，正常游戏里升不了级。'
    source: '据 ChargeArray.cs:105-138'
sources:
  - source: '铁血研发单「铁血单位充能阵列」'
    detail: '第二章研发单要求提交 2 个金属锭、2 个电子元件，交付后作为研发样品发一件；该单在 JobBoard 里标了 Hidden，生成任务列表时会跳过它，前哨站货架也没有这件（据 JobBoard.cs:463-475、JobBoard.cs:760-776、IronbloodOutpostLocation.cs:15、Localization/zh.csv:712-714）。'
related:
  - 'gw_terminal'
  - 'gw_machine_cnc'
  - 'gw_machine_ammo'
  - 'gw_machine_parts'
notes: '价格 600、占 4×4；CONTAINER_TAG。窗口的储存高度固定为 8，常量 BaseStorageH=4 没有被使用，等级只影响 Upgrade 重建窗口与箱价（据 ChargeArray.cs:13-17、40-43、105-138）。'
---
