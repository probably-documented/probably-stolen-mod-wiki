---
item_id: 'gw_mag_45_high'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '配件制造机插民用或黑市芯片后可选：工作量 30，材料打印塑料 3，比标准空匣多 1 个塑料、多 5 点工作量，换来两盒容量。'
    source: '据 MachineRecipes.cs:136-153、MagContent.cs:187-204'
  - type: 'process'
    text: '灌装机普通模式：空加长匣 1 只、金属锭 2、废金属 2，工作量 20，出 gw_mag_45_high_full；穿甲模式：空加长匣加金属锭 2，工作量 20，出 gw_mag_45_high_ap。两盒材料都按倍数翻倍。'
    source: '据 MachineController.cs:681-757、MagContent.cs:172-175、MagContent.cs:216-241、MagContent.cs:245-253'
  - type: 'drag-target'
    text: '装到 .45 枪上：空加长匣给人机工效 −2，可靠性基础值仍是 3；它是 UMP45 唯一收的 .45 匣，M1911 与沙漠之鹰也能装。'
    source: '据 MagItems.cs:81-105、GunsContent.cs:930-949、GunItems.cs:359-379'
sources:
  - source: '配件制造机（gw_machine_parts）'
    detail: '加长空匣和标准空匣同表，插民用或黑市芯片即可选，单件工作量 30、打印塑料 3。（据 MachineRecipes.cs:136-153、MagContent.cs:187-204）'
related:
  - 'gw_mag_45'
  - 'gw_mag_45_high_full'
  - 'gw_mag_45_high_ap'
  - 'gw_gun_ump45'
  - 'gw_chip_blackmarket'
  - 'gw_machine_parts'
notes: '价格 40、占 2×3，不能叠放；空匣无违禁等级，说明栏自动写成「可灌装 2 盒（7 发）」；加长匣的负修正只落在人机工效上（据 MagItems.cs:21、MagItems.cs:85-92、MagContent.cs:132、MagContent.cs:172-175）。'
---
