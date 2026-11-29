---
item_id: 'gw_chip_blackmarket'
mod: 'deep_space_armory'
usage:
  - type: 'mod'
    text: '插进便携数控机床或配件制造机的芯片格：数控机床能造黑市系两把枪（雷电手枪、UMP45 冲锋枪），并按代码额外放行民用系的两把枪，还能造不分系列的全部零件；配件制造机没有黑市系专属件，靠它放行的是民用系配件；插进灌装机可做与装 9mm、.45 弹匣。芯片在加工时锁住，完工取回。'
    source: '据 MachineRecipes.cs:23-103、MachineRecipes.cs:108-170、MachineController.cs:255-269、MachineController.cs:639'
  - type: 'limit'
    text: '违禁等级 2，持枪械许可 II 也不会像民用芯片那样被 ArmoryPermits 转成受限物品，带在身上仍算违禁品。'
    source: '据 ChipsContent.cs:23-30、ArmoryPermits.cs:22-30'
  - type: 'sell'
    text: '基准价 300；铁血工造前哨站标价 500，是四色芯片里最贵的常售品。'
    source: '据 ChipsContent.cs:27、IronbloodOutpostLocation.cs:81-99'
sources:
  - source: '黑市军火贩子'
    detail: '黑市声望到 20 且天数除以 7 余 2 时上门；开场对白结束时先追加 1 枚黑市芯片，再随机拿 2 到 4 件箱子或弹匣，桌面放不下时该件直接销毁（据 Suppliers.cs:252-290、Suppliers.cs:2736-2742）。'
  - source: '铁血工造前哨站'
    detail: '货架常售，标价 500；购买时直接扣资金，不限当日件数（据 IronbloodOutpostLocation.cs:15、81-99、344-390）。'
  - source: '任务板「爱与和平 II」'
    detail: '第一章任务，出售 5 把违禁武器后给 1 枚黑市芯片；第三档 10 把给大型黑市武器箱（据 JobBoard.cs:383-410、Localization/zh.csv:534-539）。'
related:
  - 'gw_chip_civil'
  - 'gw_chip_ironblood_2'
  - 'gw_machine_parts'
  - 'gw_gun_ump45'
notes: '价格 300、占 1×1；系列为 blackmarket，带 GW_CHIP_TAG、GW_CHIP_SERIES 与 PRINTER_CHIP_TAG，违禁等级 2。它在数控机床与配件制造机里同时放行 civil 系列，所以能覆盖民用系配方（据 ChipsContent.cs:23-30、MachineRecipes.cs:39-44、79）。'
---
