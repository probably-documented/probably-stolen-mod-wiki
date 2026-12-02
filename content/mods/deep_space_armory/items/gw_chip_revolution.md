---
item_id: 'gw_chip_revolution'
mod: 'deep_space_armory'
usage:
  - type: 'mod'
    text: '插进便携数控机床或配件制造机的芯片格：数控机床能造革命军系 16 把枪，从 tac-9、UZI 到 AK12、OTs-14 都在清单里，还能造不分系列的全部零件；配件制造机做革命军系配件；插进灌装机可做与装 5.45×39、7.62×39、7.62×51、9×39 弹匣。芯片加工时锁住，完工取回。'
    source: '据 GunsContent.cs:98-105、MachineRecipes.cs:23-103、MachineRecipes.cs:108-170、MachineController.cs:255-269、MachineController.cs:639'
  - type: 'limit'
    text: '违禁等级 3，是四色芯片里最高的一档；ArmoryPermits 没有给革命军芯片任何许可豁免，带在身上始终算违禁品。'
    source: '据 ChipsContent.cs:39-46、ArmoryPermits.cs:22-30'
  - type: 'sell'
    text: '基准价 0，出售或计入资产都不产生钱；它本身不卖给玩家，只能靠联络员或研发单拿。'
    source: '据 ChipsContent.cs:43、IronbloodOutpostLocation.cs:15'
sources:
  - source: '革命军联络员'
    detail: '革命军声望到 40 时，联络员会上门一次；对白结束把 1 枚芯片直接塞进店内库存，成功后记下 gw_chip_rev_delivered，塞不下就留到下次再送（据 Suppliers.cs:2076-2115、Suppliers.cs:2608-2630）。'
  - source: '任务板「革命军芯片开发」'
    detail: '第二章研发单，提交 1 个革命军零件、3 个电子元件、1 个金属锭、2 个废金属，交付后给 1 枚，最多做 2 次；第二次每种材料各多要 1 个（据 JobBoard.cs:444-461、JobBoard.cs:1010-1024、Localization/zh.csv:1147-1149）。'
related:
  - 'gw_chip_security'
  - 'gw_part_rebel'
  - 'gw_machine_cnc'
  - 'gw_gun_ak74'
notes: '价格 0、占 1×1；系列为 revolution，带 GW_CHIP_TAG、GW_CHIP_SERIES 与 PRINTER_CHIP_TAG，违禁等级 3。革命军系的枪械清单共 16 把（据 GunsContent.cs:98-105、ChipsContent.cs:39-46）。'
---
