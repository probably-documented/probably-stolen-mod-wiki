---
item_id: 'gw_mag_762x51_ap'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装进 M110、HK417、PSG-1、WA2000、FAL 或 G3A3：火力 +25%，人机工效不变；可靠性基础值从普通满匣的 3 降到 2，一匣 20 发穿甲弹。'
    source: '据 MagItems.cs:81-105、MagContent.cs:153、GunsContent.cs:587、GunsContent.cs:613、GunsContent.cs:740、GunsContent.cs:798、GunsContent.cs:1106、GunsContent.cs:1131'
  - type: 'process'
    text: '灌装机穿甲模式：空匣 1 只、金属锭 1、废金属 1，工作量 20；材料与普通档一模一样，只有面板档位决定出本件还是 gw_mag_762x51_full。'
    source: '据 MachineController.cs:157-168、MachineController.cs:681-757、MagContent.cs:133-144、MagContent.cs:224-242'
  - type: 'limit'
    text: '违禁等级 2，只有 II 级枪证才能转成受限 2 类；同时带 ARMOR_PIERCING_AMMO 标签，代理人收购时按穿甲弹药计价，价格比普通满匣高 60。'
    source: '据 MagContent.cs:235-241、MagItems.cs:30-40、ArmoryPermits.cs:43-51'
sources:
  - source: '弹药灌装机（gw_machine_ammo）'
    detail: '空匣身上存着穿甲目标 id，切到「穿甲弹」后工作量 20 出本件；因为这一档的灌装材料与普通档相同，塞错档位只会换掉产出，不会省料。（据 MagItems.cs:52-60、MachineController.cs:157-168、MagContent.cs:235-241）'
related:
  - 'gw_mag_762x51'
  - 'gw_mag_762x51_full'
  - 'gw_mag_762x51_high_ap'
  - 'gw_gun_hk417'
  - 'gw_machine_ammo'
notes: '价格 165，等于空匣 20 加一盒 145；占 2×2，不能叠放；违禁等级 2，物品类型 AMMUNITION，弹药类型 ARMOR_PIERCING_AMMO；穿甲档带废金属这一点与 5.56、5.45 与 7.62×39 的穿甲档不同（据 MagContent.cs:140-153、MagContent.cs:235-241、MagItems.cs:21-40）。'
---
