---
item_id: 'gw_mag_9mm_high_ap'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装进 9mm 枪：火力 +35%，是 9mm 组最高的一档；人机工效 −6、可靠性基础值 2，两项都是组内最差，换来的是一匣 30 发穿甲弹。'
    source: '据 MagItems.cs:83-92、GunsContent.cs:129、GunsContent.cs:232'
  - type: 'process'
    text: '穿甲模式：gw_mag_9mm_high 空匣 1 只、金属锭 2、废金属 2，工作量 20，出一匣两盒 30 发穿甲弹；材料按盒翻倍，工作量也翻倍。'
    source: '据 MachineController.cs:681-757、MagContent.cs:224-241、MagContent.cs:245-253'
  - type: 'limit'
    text: '违禁等级 2，只有 II 级枪证能转受限 2 类；同时是 AMMUNITION 且带 ARMOR_PIERCING_AMMO 标签，无证携带按违禁品处理。'
    source: '据 MagContent.cs:235-241、MagItems.cs:30-40、ArmoryPermits.cs:43-51'
sources:
  - source: '弹药灌装机（gw_machine_ammo）'
    detail: '同一只加长空匣在普通模式出 170 价位的满匣，切到穿甲模式才走本件，所以灌装前要先选对模式；工作量按每只 20 计。（据 MachineController.cs:442-450、MachineController.cs:681-757、MagContent.cs:235-241）'
related:
  - 'gw_mag_9mm_high'
  - 'gw_mag_9mm_high_full'
  - 'gw_mag_9mm_ap'
  - 'gw_gun_g18'
  - 'gw_machine_ammo'
notes: '价格 300（40 加 130×2）、占 2×3，不能叠放；违禁等级 2，物品类型 AMMUNITION，弹药类型 ARMOR_PIERCING_AMMO（据 MagContent.cs:224-241、MagItems.cs:30-40、ArmoryPermits.cs:43-51）。'
---
