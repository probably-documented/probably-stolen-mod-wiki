---
item_id: 'gw_mag_45_high_full'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装进 UMP45 的弹匣槽：火力 +20%、人机工效 −4，可靠性基础值 3；UMP45 只收两盒的加长匣，所以这是它少数能用的普通弹匣之一，M1911 与沙漠之鹰也能装。'
    source: '据 MagItems.cs:81-105、GunsContent.cs:930-949、GunItems.cs:359-379'
  - type: 'process'
    text: '灌装机普通模式把 gw_mag_45_high 灌满：空匣 1 只、金属锭 2、废金属 2，工作量 20，一匣 14 发；材料是标准匣的两倍，工作量也是两倍。'
    source: '据 MachineController.cs:681-757、MagContent.cs:172-175、MagContent.cs:216-221'
  - type: 'sell'
    text: 'AMMUNITION 类型，代理人与铁血建筑师都收；代理人预算 800 + 天数×20，建筑师预算 500 + 天数×10，两者都按 100% 折算。'
    source: '据 MagItems.cs:33-34、Suppliers.cs:532-554、Suppliers.cs:1225-1237'
sources:
  - source: '弹药灌装机（gw_machine_ammo）'
    detail: '进料格里放一只 .45 加长空匣与两盒份的金属锭、废金属，普通模式工作量 20；进料格一次可混放多只空匣，机器按各自工作量累加。（据 MachineController.cs:708-757、MagContent.cs:216-221）'
related:
  - 'gw_mag_45_high'
  - 'gw_mag_45_high_ap'
  - 'gw_mag_45_full'
  - 'gw_gun_ump45'
  - 'gw_machine_ammo'
notes: '价格 200、占 2×3，不能叠放；违禁等级 1，I 级枪证可转为受限 1 类；弹药类型 NORMAL_AMMO（据 MagContent.cs:216-221、MagItems.cs:30-40、ArmoryPermits.cs:43-51）。'
---
