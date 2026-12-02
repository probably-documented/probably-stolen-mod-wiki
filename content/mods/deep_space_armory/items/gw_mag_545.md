---
item_id: 'gw_mag_545'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '配件制造机必须插革命军芯片才会列出这只空匣（民用、黑市、治安部芯片都没有 5.45 配方）：工作量 25，材料打印塑料 2，一次一只。'
    source: '据 MachineRecipes.cs:108-134、MachineRecipes.cs:136-153、MagContent.cs:187-204'
  - type: 'process'
    text: '灌装机普通模式：空匣 1 只、金属锭 1、废金属 1，工作量 20，出 gw_mag_545_full；穿甲模式把废金属换成省掉、只留金属锭 1，出 gw_mag_545_ap；一匣 30 发。'
    source: '据 MachineController.cs:681-757、MagContent.cs:146、MagContent.cs:216-241'
  - type: 'drag-target'
    text: '装到 5.45 口径的枪上：空匣无百分比加成，可靠性基础值 3；允许清单是 AK74、AK105、AK12、RPK16 四把，四把都同时收标准匣与加长匣。'
    source: '据 MagItems.cs:81-105、GunsContent.cs:979、GunsContent.cs:1004、GunsContent.cs:1029、GunsContent.cs:1080'
sources:
  - source: '配件制造机（gw_machine_parts）'
    detail: '革命军芯片的配件表里带 5.45、7.62×39、7.62×51 与 9×39 四套空匣，本件是其中最便宜的一档，单件工作量 25、打印塑料 2。（据 MachineRecipes.cs:136-153、MagContent.cs:146）'
related:
  - 'gw_mag_545_full'
  - 'gw_mag_545_ap'
  - 'gw_mag_545_high'
  - 'gw_gun_ak74'
  - 'gw_chip_revolution'
  - 'gw_machine_parts'
notes: '价格 20、占 2×2，不能叠放；空匣无违禁等级，说明栏自动写成「可灌装 1 盒（30 发）」；口径标签值 545（据 MagItems.cs:21-29、MagItems.cs:62-79、MagContent.cs:146）。'
---
