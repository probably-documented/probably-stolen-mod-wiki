---
item_id: 'gsx_chip_compact_smg'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进打印机的芯片槽：进度 80，一次消耗 6 卷 3D 打印耗材，直接打印出一整把大黄蜂冲锋枪，不需要框架也不需要枪械零件；塑料路线不要求金属打印或数控模组。'
    source: '据 Printing.cs:110-117、Printing.cs:236-247、zh.csv:231'
  - type: 'use'
    text: '打印机里装精密喷嘴模组时，打出来的枪基础属性加成 20%（每枚喷嘴 +20%，最多叠到 +40%），并把成色直接设成全新；只在打印整枪时生效。'
    source: '据 NozzlePatch.cs:25-39、Production.cs:38-40'
  - type: 'limit'
    text: '塑料枪没有框架可回炉：只能用塑料枪械零件修，且只能修到「良好」；成色已经是良好或更好时零件不生效。'
    source: '据 PrintedParts.cs:37-58、zh.csv:83'
sources:
  - source: '维克丝的军械库'
    detail: '合同 III 与三级资格到位后才上架，基准价 720；芯片在折扣范围内。（据 NightShop.cs:136、NightShop.cs:309-313、NightShop.cs:550-609）'
related:
  - 'gsx_compact_smg'
  - 'gsx_chip_pocket_pistol'
  - 'gsx_module_nozzle'
  - 'gsx_chip_pouch'
notes: '基础价 600、占 1×1，贴图沿用原版 printer_chip_pistol（据 Printing.cs:113、Printing.cs:238）。按她的耗材价每卷 16 算，6 卷只值 96，贵的部分是芯片；打出来的大黄蜂默认状态良好（Guns.cs:209），装喷嘴后直接变全新（据 NightShop.cs:100-105、Guns.cs:209、NozzlePatch.cs:35-38）。'
---
