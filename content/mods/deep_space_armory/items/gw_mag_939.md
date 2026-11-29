---
item_id: 'gw_mag_939'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '只有革命军芯片能让配件制造机列出 9×39 空匣：工作量 25、打印塑料 2，一次一只；民用、黑市、治安部三条系列都做不了这个口径。'
    source: '据 MachineRecipes.cs:114-135、MachineRecipes.cs:136-153、MagContent.cs:159、MagContent.cs:187-204'
  - type: 'process'
    text: '灌装普通模式：空匣 1 只、金属锭 1、打印塑料 1，工作量 20，成一盒 20 发的 gw_mag_939_full；9×39 的灌装材料用打印塑料而不是废金属，这点与 9mm、.45 组都不同。'
    source: '据 MachineController.cs:681-757、MagContent.cs:159、MagContent.cs:216-221'
  - type: 'limit'
    text: '本口径没有穿甲变体，空匣身上不写 GW_MAG_AP_ID；把空匣放进灌装机再切穿甲模式，状态栏会提示「这些弹匣没有穿甲弹版本，请切回普通模式」。'
    source: '据 MagItems.cs:43-60、MagContent.cs:159、MachineController.cs:442-448'
  - type: 'drag-target'
    text: '空匣只把可靠性基础值定为 3，没有火力与人机工效修正；VSS、9A-91、AS Val、OTs-14 四把 9×39 枪都收，占 2×2。'
    source: '据 MagItems.cs:81-105、GunsContent.cs:820、GunsContent.cs:848、GunsContent.cs:873、GunsContent.cs:902'
sources:
  - source: '配件制造机（gw_machine_parts）'
    detail: '革命军系列的口径白名单是 5.45、7.62×39、7.62×51 与 9×39 四档；四档空匣的底价都是 20、材料都是打印塑料 2、工作量 25，差别只在上膛盒数与满匣价格。（据 MachineRecipes.cs:114-135、MachineRecipes.cs:136-153、MagContent.cs:159、MagContent.cs:187-204）'
related:
  - 'gw_mag_939_full'
  - 'gw_gun_vss'
  - 'gw_gun_asval'
  - 'gw_chip_revolution'
  - 'gw_machine_ammo'
notes: '价格 20、占 2×2，不能叠放；空匣没有违禁等级，说明栏写成「可灌装 1 盒（20 发）」；没有穿甲变体，空匣只带普通目标 id（据 MagItems.cs:21-29、MagItems.cs:43-60、MagContent.cs:159）。'
---
