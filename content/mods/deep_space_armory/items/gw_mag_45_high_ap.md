---
item_id: 'gw_mag_45_high_ap'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装进 UMP45、M1911 或沙漠之鹰：火力 +35%，是本组里最高的一档；人机工效 −6，是加长匣里最重的代价，可靠性基础值也降到 2。'
    source: '据 MagItems.cs:83-92、GunsContent.cs:930-949'
  - type: 'process'
    text: '灌装机穿甲模式把 gw_mag_45_high 灌满：空加长匣 1 只加金属锭 2，工作量 20，一匣 14 发穿甲弹；不用废金属。'
    source: '据 MachineController.cs:681-757、MagContent.cs:224-241、MagContent.cs:245-253'
  - type: 'limit'
    text: '违禁等级 2，只有 II 级枪证才能洗成受限 2 类；同时它是 AMMUNITION 且带 ARMOR_PIERCING_AMMO 标签，卖给代理人时按穿甲弹药计价。'
    source: '据 MagContent.cs:235-241、MagItems.cs:30-40、ArmoryPermits.cs:43-51'
sources:
  - source: '弹药灌装机（gw_machine_ammo）'
    detail: '空加长匣在普通模式会出 200 价位的满匣，只有切到穿甲模式才走本件，所以灌装前要先在面板上选对模式；工作量同样 20。（据 MachineController.cs:444-450、MachineController.cs:681-757、MagContent.cs:235-241）'
related:
  - 'gw_mag_45_high'
  - 'gw_mag_45_high_full'
  - 'gw_mag_45_ap'
  - 'gw_gun_ump45'
  - 'gw_machine_ammo'
notes: '价格 330、占 2×3，不能叠放；违禁等级 2，无证即违禁品；物品类型 AMMUNITION，弹药类型 ARMOR_PIERCING_AMMO（据 MagContent.cs:235-241、MagItems.cs:21-40）。'
---
