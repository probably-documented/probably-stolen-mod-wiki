---
item_id: 'gw_mag_45'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '在配件制造机里插民用芯片或黑市芯片，配件配方表里会多出这只空匣：工作量 25，材料是打印塑料 2，一次产出一只。'
    source: '据 MachineRecipes.cs:136-153、MachineRecipes.cs:108-118、MagContent.cs:187-204'
  - type: 'process'
    text: '放进灌装机的进料格并选普通模式，一只空匣配金属锭 1 与废金属 1、工作量 10，产出一只 gw_mag_45_full；切到穿甲模式则改吃金属锭 1，产出 gw_mag_45_ap。空匣身上写死了这两个目标 id，机器不用芯片也能读。'
    source: '据 MachineController.cs:681-757、MagItems.cs:43-60、MagContent.cs:132-136'
  - type: 'drag-target'
    text: '拖进 .45 口径枪的弹匣槽：空匣不带任何百分比加成，只把可靠性基础值定为 3；允许清单覆盖 M1911、沙漠之鹰与 UMP45，但 UMP45 的槽只收两盒的加长匣，所以标准空匣实际只能装前两把。'
    source: '据 MagItems.cs:81-105、GunsContent.cs:258、GunsContent.cs:283、GunsContent.cs:930-949、GunItems.cs:359-379'
sources:
  - source: '配件制造机（gw_machine_parts）'
    detail: '插民用或黑市芯片后出现在配件配方表里，材料打印塑料 2、工作量 25；机器自带 2 到 3 批的批量选项，这里按单件算。（据 MachineRecipes.cs:136-153、MagContent.cs:203、MachineController.cs:172-181）'
related:
  - 'gw_mag_45_full'
  - 'gw_mag_45_ap'
  - 'gw_mag_45_high'
  - 'gw_gun_m1911'
  - 'gw_chip_civil'
  - 'gw_machine_parts'
notes: '价格 12、占 2×2，不能叠放；空匣没有违禁等级，除两个装填目标 id 外只带 GW_MAG_TAG 与 45 口径标签，说明栏自动写成「可灌装 1 盒（7 发）」（据 MagItems.cs:21-29、MagItems.cs:62-79、MagContent.cs:132）。'
---
