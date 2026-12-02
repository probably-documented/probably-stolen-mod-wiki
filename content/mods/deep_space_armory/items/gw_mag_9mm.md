---
item_id: 'gw_mag_9mm'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '在配件制造机里插民用芯片或黑市芯片，配件表就会列出这只空匣：工作量 25、打印塑料 2，一次出一只；口径白名单把 9mm 与 .45 分给这两条系列，治安部和革命军芯片都做不了它。'
    source: '据 MachineRecipes.cs:114-135、MachineRecipes.cs:136-153、MagContent.cs:131、MagContent.cs:187-204'
  - type: 'process'
    text: '灌装机普通模式：空匣 1 只加废金属 2，工作量 10 就成一盒 15 发的 gw_mag_9mm_full；切到穿甲模式改吃金属锭 1 与废金属 1，出 gw_mag_9mm_ap。9mm 与 .45 的灌装工作量只有 10，是全部口径里最短的一档。'
    source: '据 MachineController.cs:681-757、MagContent.cs:109-112、MagContent.cs:131、MagContent.cs:216-241'
  - type: 'drag-target'
    text: '拖进 9mm 口径枪的弹匣槽：空匣只把可靠性基础值定为 3，不带火力或人机工效修正；允许清单覆盖 92 式、格洛克 18、tac-9、UZI、蝎式 EVO3 五把，五把都同时收标准匣与加长匣。'
    source: '据 MagItems.cs:81-105、GunsContent.cs:129、GunsContent.cs:154、GunsContent.cs:179、GunsContent.cs:205、GunsContent.cs:232'
sources:
  - source: '配件制造机（gw_machine_parts）'
    detail: '民用与黑市两条系列都能列出 9mm 空匣，材料固定为打印塑料 2，只有加长版才涨到 3；机器需要通电作业，单件工作量 25。（据 MachineRecipes.cs:114-135、MachineRecipes.cs:136-153、MagContent.cs:131、MagContent.cs:187-204）'
related:
  - 'gw_mag_9mm_full'
  - 'gw_mag_9mm_ap'
  - 'gw_mag_9mm_high'
  - 'gw_gun_g18'
  - 'gw_chip_civil'
  - 'gw_machine_ammo'
notes: '价格 10、占 2×2，不能叠放；空匣没有违禁等级，说明栏自动写成「可灌装 1 盒（15 发）」；口径标签值 9（据 MagItems.cs:21-29、MagItems.cs:62-66、MagContent.cs:131）。'
---
