---
item_id: 'gw_part_ic'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '在便携数控机床的芯片格里插任意系列芯片（民用、黑市、治安部、革命军都行），配方表里都会多出集成电路：普通电子件 1 个加打印机塑料 1 份，工作量 35，出 1 块；机床一次只做 1 件，一晚推进一个周期。'
    source: '据 PartsContent.cs:60-73、MachineRecipes.cs:23-62、MachineController.cs:599-601'
  - type: 'craft'
    text: '它是高阶枪械的电子件：M4A1 升阶要 1 块，HK417 要 2 块（另加高精组件 2 个），AUG 制造要 2 块，M200 升阶要 1 块，AK-12 升阶要 1 块；.50 弹匣的装填配方也要 1 块，是唯一吃集成电路的弹匣配方。'
    source: '据 GunsContent.cs:511-534、GunsContent.cs:541-559、GunsContent.cs:613-635、GunsContent.cs:714-737、GunsContent.cs:766-795、GunsContent.cs:1029-1052、MagContent.cs:160-165'
  - type: 'limit'
    text: '违禁等级 0，带在身上不算违禁品，也不需要枪械许可；价值 45，但前哨站货架和终端的采购清单里都没有它，外面买不到。'
    source: '据 PartsContent.cs:60-73、IronbloodOutpostLocation.cs:15'
sources:
  - source: '便携数控机床'
    detail: '插任意系列芯片都能造，材料是普通电子件 1、打印机塑料 1，工作量 35，产出 1 块；同一张配方表里零件与枪械并列，通常先攒零件再造枪（据 MachineRecipes.cs:47-60、PartsContent.cs:60-73）。'
  - source: '破坏者到访'
    detail: '破坏者到店、对白结束后补货，从「高精组件 / 集成电路」里随机取 2 到 4 件摆上货架；这是不开机床时唯一能拿到集成电路的路子（据 Suppliers.cs:698-707）。'
related:
  - 'gw_part_precision'
  - 'gw_part_security'
  - 'gw_part_rebel'
  - 'gw_machine_cnc'
  - 'gw_gun_hk417'
notes: '价格 45、占 2×2；MATERIAL 类型并带 MATERIAL_TAG，违禁等级 0。四种零件里它的工作量是 35、只出 1 块，但配方不挑芯片系列（据 PartItems.cs:5-13、PartsContent.cs:60-73）。'
---
