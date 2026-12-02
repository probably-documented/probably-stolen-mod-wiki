---
item_id: 'gw_mag_762x39_high'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '配件制造机插革命军芯片才列得出来：口径放行表里 7.62×39 只写在革命军一系，治安部、民用与黑市芯片的清单都没有它；工作量 30、打印塑料 3。'
    source: '据 MachineRecipes.cs:108-134、MachineRecipes.cs:136-153、MagContent.cs:187-204'
  - type: 'process'
    text: '灌装机普通模式：空加长匣 1 只、金属锭 2、废金属 2、工作量 40，出 gw_mag_762x39_high_full（60 发）；穿甲模式：空加长匣加金属锭 2、工作量 40，出 gw_mag_762x39_high_ap。'
    source: '据 MachineController.cs:681-757、MagContent.cs:172-175、MagContent.cs:205-241'
  - type: 'drag-target'
    text: '装到 AK103 上：空加长匣给人机工效 −2，可靠性基础值仍是 3；AK103 的标准匣与加长匣都收，本件占 2×3 格。'
    source: '据 MagItems.cs:21、MagItems.cs:81-105、GunsContent.cs:1055-1057'
sources:
  - source: '配件制造机（gw_machine_parts）'
    detail: '空匣配方只吃打印塑料：标准档工作量 25、塑料 2，加长档 30、塑料 3；本件是 7.62×39 的空匣，必须插革命军芯片才会出现在表里。（据 MachineRecipes.cs:108-153、MagContent.cs:187-204）'
related:
  - 'gw_mag_762x39'
  - 'gw_mag_762x39_full'
  - 'gw_mag_762x39_high_full'
  - 'gw_gun_ak103'
  - 'gw_chip_revolution'
  - 'gw_machine_parts'
notes: '价格 40、占 2×3，不能叠放；空匣无违禁等级，说明栏自动写成「可灌装 2 盒（30 发）」；两盒的灌装材料与工作量都是标准匣的两倍（据 MagContent.cs:88-96、MagContent.cs:147-151、MagItems.cs:21-28）。'
---
