---
item_id: 'gw_mag_762x39_full'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装进 AK103 的弹匣槽：火力 +15%，人机工效不减，可靠性基础值 3；一匣 30 发，是 7.62×39 口径唯一能装的枪。'
    source: '据 MagItems.cs:81-105、MagContent.cs:152、GunsContent.cs:1055-1057'
  - type: 'process'
    text: '灌装机普通模式灌成：gw_mag_762x39 空匣 1 只、金属锭 1、废金属 1，工作量 20；机器面板只有普通/穿甲两档，没有芯片格，通电就能干。'
    source: '据 MachineController.cs:157-168、MachineController.cs:681-757、MagContent.cs:147-151'
  - type: 'sell'
    text: '物品类型是 AMMUNITION，代理人按弹药收，预算 800 + 天数×20；铁血建筑师也收弹药，预算 500 + 天数×10，折算率都是 100%。'
    source: '据 MagItems.cs:33-34、Suppliers.cs:532-537、Suppliers.cs:1225-1238'
sources:
  - source: '弹药灌装机（gw_machine_ammo）'
    detail: '一只 7.62×39 空匣配一盒份的金属锭与废金属，普通模式下工作量 20 出本件；进料格的空匣一次最多扫 24 只，机器按合计工作量推进。（据 MachineController.cs:708-757、MagContent.cs:205-222）'
related:
  - 'gw_mag_762x39'
  - 'gw_mag_762x39_ap'
  - 'gw_mag_762x39_high_full'
  - 'gw_gun_ak103'
  - 'gw_machine_ammo'
notes: '价格 120，正是空匣 20 加一盒 100；占 2×2，不能叠放；违禁等级 1，I 级枪证可转为受限 1 类；弹药类型标签 NORMAL_AMMO（据 MagContent.cs:205-222、MagItems.cs:21-40、ArmoryPermits.cs:43-51）。'
---
