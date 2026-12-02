---
item_id: 'gw_chip_ironblood_2'
mod: 'deep_space_armory'
usage:
  - type: 'mod'
    text: '系列是 blackmarket，插进便携数控机床能造雷电手枪、UMP45 以及民用系的 92 式、格洛克 18，还能造全部零件；配件制造机没有黑市系专属件，靠它放行的是民用系配件；灌装机可做与装 9mm、.45 弹匣。加工时锁住，完工取回。'
    source: '据 ChipsContent.cs:53-57、MachineRecipes.cs:23-103、MachineRecipes.cs:108-170、MachineController.cs:255-269、MachineController.cs:639'
  - type: 'limit'
    text: '违禁等级 0，带在身上不算违禁品；权限按代码等同于黑市芯片，但价格只有 1，前哨站也不卖。'
    source: '据 ChipsContent.cs:55-57、IronbloodOutpostLocation.cs:15'
  - type: 'sell'
    text: '基准价 1，出售没有收益；把它当黑市芯片用才有价值。'
    source: '据 ChipItems.cs:36-38、ChipsContent.cs:55'
sources:
  - source: '代理人（铁血指定合作商）'
    detail: '铁血声望到 40 拿到「铁血指定合作商」后，下一次代理人对白结束把 1 枚二级权限芯片放上柜台；只给一次，用 gw_gifted_chip2 记录（据 IronbloodFaction.cs:29-41、Suppliers.cs:299-318、Suppliers.cs:600-628）。'
related:
  - 'gw_chip_blackmarket'
  - 'gw_chip_ironblood_1'
  - 'gw_machine_parts'
  - 'gw_gun_ump45'
notes: '价格 1、占 1×1；系列为 blackmarket，带 GW_CHIP_TAG、GW_CHIP_SERIES 与 PRINTER_CHIP_TAG，违禁等级 0。它和黑市芯片的配方范围相同，区别只在价格、获取方式和名字（据 ChipsContent.cs:53-57、ChipsContent.cs:23-30）。'
---
