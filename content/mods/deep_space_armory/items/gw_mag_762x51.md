---
item_id: 'gw_mag_762x51'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '配件制造机插治安部或革命军芯片：工作量 25、材料打印塑料 2，一次产出一只；7.62×51 两系都放行，民用与黑市芯片的清单里没有它。'
    source: '据 MachineRecipes.cs:108-134、MachineRecipes.cs:136-153、MagContent.cs:153、MagContent.cs:187-204'
  - type: 'process'
    text: '放进灌装机普通模式：空匣 1 只、金属锭 1、废金属 1，工作量 20，出 gw_mag_762x51_full；穿甲模式同样吃金属锭 1 与废金属 1，产出 gw_mag_762x51_ap——这组是本 mod 里少见的「穿甲也要废金属」口径。'
    source: '据 MachineController.cs:681-757、MagItems.cs:43-60、MagContent.cs:133-144'
  - type: 'drag-target'
    text: '拖进 7.62×51 口径的弹匣槽：空匣不带加成，只把可靠性基础值定为 3；允许清单覆盖 M110、HK417、PSG-1、WA2000、FAL、G3A3，M200 因没有弹匣槽不在其列。'
    source: '据 MagItems.cs:81-105、GunsContent.cs:587、GunsContent.cs:613、GunsContent.cs:740、GunsContent.cs:798、GunsContent.cs:1106、GunsContent.cs:1131、GunsContent.cs:789'
sources:
  - source: '配件制造机（gw_machine_parts）'
    detail: '插治安部或革命军芯片后出现在空匣配方表里，单件工作量 25、打印塑料 2；机器自带 1 到 3 批的批量选项，按单件算材料不变。（据 MachineRecipes.cs:136-153、MagContent.cs:203、MachineController.cs:170-181）'
  - source: '治安部剩余军需 / 革命军军需官 / 黑市军火商'
    detail: '三种客人的库存都会随机上架本件：治安部剩余军需抽 1 到 3 只、每次在 7.62×51 与 5.56 空匣里二选一，且只在你持有枪证时上架；革命军军需官同样 1 到 3 只；黑市军火商把 6 项物资洗牌取前 2 到 4 项，本件在清单里。（据 Suppliers.cs:200-221、Suppliers.cs:252-282、SecSurplusPatch.cs:8-13）'
related:
  - 'gw_mag_762x51_full'
  - 'gw_mag_762x51_ap'
  - 'gw_mag_762x51_high'
  - 'gw_gun_m110'
  - 'gw_chip_security'
  - 'gw_machine_parts'
notes: '价格 20、占 2×2，不能叠放；空匣无违禁等级，说明栏自动写成「可灌装 1 盒（20 发）」，一盒 20 发比 7.62×39 的 30 发少（据 MagContent.cs:88-96、MagContent.cs:153、MagItems.cs:21-28）。'
---
