---
item_id: 'gw_chip_security'
mod: 'deep_space_armory'
usage:
  - type: 'mod'
    text: '插进便携数控机床或配件制造机的芯片格：数控机床能造治安部系 20 把枪，从 M1911、M16A1 到 PSG1、M700 都在清单里，还能造不分系列的全部零件；配件制造机做治安部系配件；插进灌装机可做与装 5.56×45、7.62×51 弹匣。芯片加工时锁住，完工取回。'
    source: '据 GunsContent.cs:92-96、MachineRecipes.cs:23-103、MachineRecipes.cs:108-170、MachineController.cs:255-269、MachineController.cs:639'
  - type: 'limit'
    text: '违禁等级 0，带在身上不算违禁品，也不需要枪械许可；它的价值是 0，只能靠研发单或军需官拿到，前哨站不卖。'
    source: '据 ChipsContent.cs:31-38、IronbloodOutpostLocation.cs:15'
  - type: 'sell'
    text: '基准价 0，卖给顾客或计入资产都不产生钱；真正值钱的是它能解锁的治安部枪械配方。'
    source: '据 ChipsContent.cs:35、ChipItems.cs:36-38'
sources:
  - source: '治安部军需官'
    detail: '治安部声望到 40 且有枪械许可 II 时，军需官会上门一次；对白结束把 1 枚芯片直接塞进店内库存，成功后记下 gw_chip_sec_delivered，塞不下就销毁并留到下次再送（据 Suppliers.cs:2076-2115、Suppliers.cs:2608-2630）。'
  - source: '任务板「治安部芯片开发」'
    detail: '第二章研发单，提交 1 个治安部零件、3 个电子元件、2 个金属锭，交付后给 1 枚，最多做 2 次；第二次每种材料各多要 1 个（据 JobBoard.cs:426-441、JobBoard.cs:1010-1024、Localization/zh.csv:1144-1146）。'
related:
  - 'gw_chip_revolution'
  - 'gw_part_security'
  - 'gw_machine_ammo'
  - 'gw_mag_556'
notes: '价格 0、占 1×1；系列为 security，带 GW_CHIP_TAG、GW_CHIP_SERIES 与 PRINTER_CHIP_TAG，违禁等级 0。治安部系的枪械清单共 20 把，其中 5 把在 GunsContent 里标为隐藏枪（据 GunsContent.cs:92-105、ChipsContent.cs:31-38）。'
---
