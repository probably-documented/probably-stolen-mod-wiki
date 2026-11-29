---
item_id: 'gw_mag_545_full'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装进 AK74、AK105、AK12 或 RPK16 的弹匣槽：火力 +15%，人机工效不减，可靠性基础值 3；一匣 30 发。'
    source: '据 MagItems.cs:81-105、GunsContent.cs:979、GunsContent.cs:1004、GunsContent.cs:1029、GunsContent.cs:1080'
  - type: 'process'
    text: '灌装机普通模式灌成：gw_mag_545 空匣 1 只、金属锭 1、废金属 1，工作量 20；灌装机不限口径，也不需要插芯片。'
    source: '据 MachineController.cs:681-757、MagContent.cs:146、MagContent.cs:216-221'
  - type: 'sell'
    text: 'AMMUNITION 类型，代理人与铁血建筑师都按弹药收：代理人预算 800 + 天数×20，建筑师预算 500 + 天数×10。'
    source: '据 MagItems.cs:33-34、Suppliers.cs:532-554、Suppliers.cs:1225-1237'
sources:
  - source: '弹药灌装机（gw_machine_ammo）'
    detail: '一只 5.45 空匣加一盒份金属锭与废金属，普通模式工作量 20 产出；进料格的空匣一次最多扫 24 只，机器按合计工作量推进。（据 MachineController.cs:708-757、MagContent.cs:216-221）'
related:
  - 'gw_mag_545'
  - 'gw_mag_545_ap'
  - 'gw_mag_545_high_full'
  - 'gw_gun_ak105'
  - 'gw_machine_ammo'
notes: '价格 115、占 2×2，不能叠放；违禁等级 1，I 级枪证可转为受限 1 类；弹药类型标签 NORMAL_AMMO（据 MagContent.cs:216-221、MagItems.cs:30-40、ArmoryPermits.cs:43-51）。'
---
