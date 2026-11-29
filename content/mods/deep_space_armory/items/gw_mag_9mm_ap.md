---
item_id: 'gw_mag_9mm_ap'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装进五把 9mm 枪：火力 +25%，比普通满匣多 10 个百分点；代价是可靠性基础值降到 2，人机工效不变，仍是 2×2。'
    source: '据 MagItems.cs:83-92、GunsContent.cs:129、GunsContent.cs:232'
  - type: 'process'
    text: '灌装机穿甲模式：gw_mag_9mm 空匣 1 只、金属锭 1、废金属 1，工作量 10，出一盒 15 发穿甲弹；相比普通灌装多一块金属锭、少一块废金属，工作量不变。'
    source: '据 MachineController.cs:681-757、MagContent.cs:131、MagContent.cs:224-241'
  - type: 'limit'
    text: '违禁等级 2，只有 II 级枪证能把它洗成受限 2 类；带 ARMOR_PIERCING_AMMO 标签，与普通满匣在弹药类型上分得开。'
    source: '据 MagContent.cs:235-241、MagItems.cs:30-40、ArmoryPermits.cs:43-51'
sources:
  - source: '弹药灌装机（gw_machine_ammo）'
    detail: '必须先在面板上切到穿甲模式：同一只空匣留在普通模式会变成 gw_mag_9mm_full，切对模式才走本件，工作量仍是 10。（据 MachineController.cs:442-450、MachineController.cs:681-757、MagContent.cs:224-241）'
related:
  - 'gw_mag_9mm'
  - 'gw_mag_9mm_full'
  - 'gw_mag_9mm_high_ap'
  - 'gw_gun_tac9'
  - 'gw_machine_ammo'
notes: '价格 95（10 加 85）、占 2×2，不能叠放；违禁等级 2，无证即违禁品；物品类型 AMMUNITION，弹药类型 ARMOR_PIERCING_AMMO（据 MagContent.cs:224-241、MagItems.cs:30-40、ArmoryPermits.cs:43-51）。'
---
