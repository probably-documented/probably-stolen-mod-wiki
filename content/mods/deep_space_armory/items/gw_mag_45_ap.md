---
item_id: 'gw_mag_45_ap'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装进 M1911 或沙漠之鹰：火力 +25%，比普通满匣多 10 个百分点，人机工效不变；代价是可靠性基础值只有 2，低于普通匣的 3。'
    source: '据 MagItems.cs:81-105、GunsContent.cs:258、GunsContent.cs:283'
  - type: 'process'
    text: '灌装机切到穿甲模式后，一只 gw_mag_45 空匣配金属锭 1、工作量 10 就能出本件；穿甲模式不吃废金属，材料比普通灌装更省一种。'
    source: '据 MachineController.cs:681-757、MagContent.cs:132-140、MagContent.cs:224-242'
  - type: 'limit'
    text: '违禁等级 2：只有 II 级枪证能把它洗成受限 2 类，I 级枪证不够；无证放在店里算违禁品，可被查扣。'
    source: '据 MagContent.cs:235-241、ArmoryPermits.cs:43-51'
sources:
  - source: '弹药灌装机（gw_machine_ammo）'
    detail: '面板上的「穿甲」单选决定整批口径输出，本件由 .45 空匣加金属锭灌成，工作量 10；空匣标签里另存了穿甲目标 id，所以选错模式只会出普通满匣。（据 MachineController.cs:444-450、MachineController.cs:681-757、MagItems.cs:52-60）'
related:
  - 'gw_mag_45'
  - 'gw_mag_45_full'
  - 'gw_mag_45_high_ap'
  - 'gw_gun_deagle'
  - 'gw_machine_ammo'
notes: '价格 107、占 2×2，不能叠放；弹药类型标签是 ARMOR_PIERCING_AMMO，物品类型 AMMUNITION；违禁等级 2（据 MagContent.cs:235-241、MagItems.cs:30-40）。'
---
