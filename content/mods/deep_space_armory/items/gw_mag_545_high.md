---
item_id: 'gw_mag_545_high'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '革命军芯片 + 配件制造机：工作量 30、打印塑料 3，做出这只两盒空匣；同一张表里标准匣只要 25 与塑料 2。'
    source: '据 MachineRecipes.cs:136-153、MagContent.cs:187-204'
  - type: 'process'
    text: '灌装机普通模式：空加长匣 1 只、金属锭 2、废金属 2、工作量 40，出 gw_mag_545_high_full（60 发）；穿甲模式：空加长匣加金属锭 2、工作量 40，出 gw_mag_545_high_ap。'
    source: '据 MachineController.cs:681-757、MagContent.cs:172-175、MagContent.cs:216-241、MagContent.cs:245-253'
  - type: 'drag-target'
    text: '装上 5.45 枪：空加长匣给人机工效 −2，可靠性基础值 3；AK74、AK105、AK12、RPK16 都收，占 2×3 格。'
    source: '据 MagItems.cs:21、MagItems.cs:85-92、GunsContent.cs:979、GunsContent.cs:1080'
sources:
  - source: '配件制造机（gw_machine_parts）'
    detail: '与标准空匣同表，插革命军芯片即可见；加长档工作量固定比标准档多 5，塑料多 1。（据 MachineRecipes.cs:136-153、MagContent.cs:187-204）'
related:
  - 'gw_mag_545'
  - 'gw_mag_545_full'
  - 'gw_mag_545_ap'
  - 'gw_gun_rpk16'
  - 'gw_chip_revolution'
  - 'gw_machine_parts'
notes: '价格 40、占 2×3，不能叠放；空匣无违禁等级，说明栏写成「可灌装 2 盒（30 发）」；两盒的灌装材料与工作量都是标准匣的两倍（据 MagContent.cs:146、MagContent.cs:172-175、MagItems.cs:21）。'
---
