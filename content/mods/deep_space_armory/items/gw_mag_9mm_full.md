---
item_id: 'gw_mag_9mm_full'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装进五把 9mm 枪任意一把：火力 +15%，人机工效不扣，可靠性基础值 3；一盒 15 发，和空匣一样占 2×2，比加长匣省一格高度。'
    source: '据 MagItems.cs:81-105、GunsContent.cs:129、GunsContent.cs:232'
  - type: 'process'
    text: '在灌装机普通模式里由 gw_mag_9mm 灌成：进料格放空匣 1 只、废金属 2，工作量 10；机器一次最多扫 24 只空匣，多只时工作量按只累加。'
    source: '据 MachineController.cs:681-757、MagContent.cs:131、MagContent.cs:216-221、MagContent.cs:109-112'
  - type: 'limit'
    text: '违禁等级 1，有 I 级枪证时自动转成受限 1 类；没有枪证就按违禁品处理，不能摆上明面柜台。'
    source: '据 MagContent.cs:213-221、ArmoryPermits.cs:43-51'
sources:
  - source: '弹药灌装机（gw_machine_ammo）'
    detail: '空匣身上写死了普通目标 id，机器不插芯片也能读；面板保持普通模式即可，工作量按每只 10 计，成品直接落在柜台上。（据 MagItems.cs:43-51、MachineController.cs:681-757、MagContent.cs:109-112）'
related:
  - 'gw_mag_9mm'
  - 'gw_mag_9mm_ap'
  - 'gw_mag_9mm_high_full'
  - 'gw_gun_type92'
  - 'gw_machine_ammo'
  - 'gw_machine_parts'
notes: '价格 55（10 的匣底价加 45 每盒）、占 2×2，不能叠放；违禁等级 1，物品类型 AMMUNITION，弹药类型 NORMAL_AMMO（据 MagContent.cs:131、MagContent.cs:216-221、MagItems.cs:30-40、ArmoryPermits.cs:43-51）。'
---
