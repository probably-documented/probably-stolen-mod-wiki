---
item_id: 'gw_mag_9mm_high'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '民用芯片或黑市芯片 + 配件制造机：工作量 30、打印塑料 3，做出这只两盒的加长空匣；同一张表里标准 9mm 匣只要 25 与塑料 2，加长档固定各多 5 与 1。'
    source: '据 MachineRecipes.cs:136-153、MagContent.cs:172-175、MagContent.cs:187-204'
  - type: 'process'
    text: '灌装工作量翻倍到 20：普通模式吃废金属 4，穿甲模式吃金属锭 2 与废金属 2；一匣 2 盒、共 30 发，材料是标准档的两倍。'
    source: '据 MachineController.cs:681-757、MagContent.cs:109-112、MagContent.cs:245-253'
  - type: 'drag-target'
    text: '空加长匣给人机工效 −2，可靠性基础值仍是 3；五把 9mm 枪都收它，没有只认加长匣的 9mm 枪，代价只是多占一格高，变成 2×3。'
    source: '据 MagItems.cs:21、MagItems.cs:85-92、GunsContent.cs:129、GunsContent.cs:232'
sources:
  - source: '配件制造机（gw_machine_parts）'
    detail: '与标准 9mm 空匣同在民用、黑市两条系列的配方表里，插任一芯片即可见；两盒的格子 2×3，机器按单件计工作量 30。（据 MachineRecipes.cs:114-135、MachineRecipes.cs:136-153、MagContent.cs:187-204）'
related:
  - 'gw_mag_9mm'
  - 'gw_mag_9mm_high_full'
  - 'gw_mag_9mm_high_ap'
  - 'gw_gun_evo3'
  - 'gw_chip_blackmarket'
  - 'gw_machine_parts'
notes: '价格 40、占 2×3，不能叠放；空匣没有违禁等级，说明栏写成「可灌装 2 盒（15 发）」；两盒的灌装材料与工作量都是标准匣的两倍（据 MagContent.cs:174、MagContent.cs:109-112、MagItems.cs:21）。'
---
