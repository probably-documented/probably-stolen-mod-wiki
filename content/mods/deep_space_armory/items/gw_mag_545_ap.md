---
item_id: 'gw_mag_545_ap'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装到四把 5.45 枪上：火力 +25%，人机工效不变；可靠性基础值从普通满匣的 3 降到 2，是本件唯一的负项。'
    source: '据 MagItems.cs:81-105、GunsContent.cs:979、GunsContent.cs:1004、GunsContent.cs:1029、GunsContent.cs:1080'
  - type: 'process'
    text: '灌装机穿甲模式下，gw_mag_545 空匣加金属锭 1、工作量 20 得到本件；材料只剩金属锭，比普通灌装少一种，但工作量相同。'
    source: '据 MachineController.cs:681-757、MagContent.cs:138、MagContent.cs:224-242'
  - type: 'limit'
    text: '违禁等级 2，II 级枪证才能转成受限 2 类；I 级枪证下它仍是违禁品，不能摆在明面柜台上。'
    source: '据 MagContent.cs:235-241、ArmoryPermits.cs:43-51'
sources:
  - source: '弹药灌装机（gw_machine_ammo）'
    detail: '空匣标签里存着穿甲目标 id，面板必须切到「穿甲」才会产出本件，否则同一只空匣会变成 gw_mag_545_full。（据 MagItems.cs:52-60、MachineController.cs:444-450、MachineController.cs:681-757）'
related:
  - 'gw_mag_545'
  - 'gw_mag_545_full'
  - 'gw_mag_545_high'
  - 'gw_gun_ak12'
  - 'gw_machine_ammo'
notes: '价格 175、占 2×2，不能叠放；物品类型 AMMUNITION，弹药类型 ARMOR_PIERCING_AMMO；违禁等级 2（据 MagContent.cs:235-241、MagItems.cs:21-40）。'
---
