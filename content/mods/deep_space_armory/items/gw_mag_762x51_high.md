---
item_id: 'gw_mag_762x51_high'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '配件制造机插治安部或革命军芯片：工作量 30、打印塑料 3；比标准空匣多 5 点工作量与 1 个塑料，换两盒容量。'
    source: '据 MachineRecipes.cs:108-134、MachineRecipes.cs:136-153、MagContent.cs:187-204'
  - type: 'process'
    text: '灌装机普通模式：空加长匣 1 只、金属锭 2、废金属 2、工作量 40，出 gw_mag_762x51_high_full（40 发）；穿甲模式同样吃金属锭 2 与废金属 2、工作量 40，出 gw_mag_762x51_high_ap。'
    source: '据 MachineController.cs:681-757、MagContent.cs:172-175、MagContent.cs:205-241'
  - type: 'drag-target'
    text: '空加长匣装上去只给人机工效 −2，可靠性基础值仍是 3；本口径没有强制加长的枪，标准匣照样能进 M110、HK417、PSG-1、WA2000、FAL 与 G3A3。'
    source: '据 MagItems.cs:21、MagItems.cs:81-105、GunItems.cs:359-379、GunsContent.cs:587、GunsContent.cs:1131'
sources:
  - source: '配件制造机（gw_machine_parts）'
    detail: '与标准空匣同表，插治安部或革命军芯片即可选；单件工作量 30、打印塑料 3，不额外要点火件或金属锭。（据 MachineRecipes.cs:136-153、MagContent.cs:187-204）'
related:
  - 'gw_mag_762x51'
  - 'gw_mag_762x51_high_full'
  - 'gw_mag_762x51_high_ap'
  - 'gw_gun_psg1'
  - 'gw_chip_revolution'
  - 'gw_machine_parts'
notes: '价格 40、占 2×3，不能叠放；空匣无违禁等级，说明栏自动写成「可灌装 2 盒（20 发）」；两盒的灌装材料与工作量都是标准匣的两倍（据 MagContent.cs:88-96、MagContent.cs:153、MagItems.cs:21-28）。'
---
