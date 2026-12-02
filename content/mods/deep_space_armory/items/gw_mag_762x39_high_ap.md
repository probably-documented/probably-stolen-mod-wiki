---
item_id: 'gw_mag_762x39_high_ap'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装进 AK103：火力 +35%，是 7.62 两组弹匣里最高的一档；代价是人机工效 −6，可靠性基础值也从 3 降到 2，一匣 60 发。'
    source: '据 MagItems.cs:81-105、MagContent.cs:152、GunsContent.cs:1055-1057'
  - type: 'process'
    text: '灌装机穿甲模式：空加长匣 1 只加金属锭 2，工作量 40，不用废金属；同一只空匣切到普通模式则出 gw_mag_762x39_high_full，材料多一种。'
    source: '据 MachineController.cs:157-168、MachineController.cs:681-757、MagContent.cs:224-241、MagContent.cs:245-253'
  - type: 'limit'
    text: '违禁等级 2，只有 II 级枪证才能洗成受限 2 类；无证携带按违禁品处理，摆在货架上也会被查。'
    source: '据 MagContent.cs:235-241、ArmoryPermits.cs:43-51'
sources:
  - source: '弹药灌装机（gw_machine_ammo）'
    detail: '空匣标签里存着穿甲目标 id，面板必须切到「穿甲弹」才会产出本件，否则同一只空匣走普通档变成满匣；工作量同为 40。（据 MagItems.cs:52-60、MachineController.cs:157-168、MagContent.cs:235-241）'
related:
  - 'gw_mag_762x39_high'
  - 'gw_mag_762x39_high_full'
  - 'gw_mag_762x39_ap'
  - 'gw_gun_ak103'
  - 'gw_machine_ammo'
notes: '价格 360，等于空匣 40 加两盒 160×2；占 2×3，不能叠放；违禁等级 2，物品类型 AMMUNITION，弹药类型 ARMOR_PIERCING_AMMO（据 MagContent.cs:235-241、MagItems.cs:21-40）。'
---
