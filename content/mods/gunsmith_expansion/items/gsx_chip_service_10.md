---
item_id: 'gsx_chip_service_10'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '装进 3D 打印机的芯片槽，同时要求金属打印模组和计算机数控模组；放 2 个金属锭、进度 70 打完后得到 1 个“哨兵10”冲锋手枪打印框架'
    source: '据 GunsmithExpansion/Printing.cs:49-57、222-231'
  - type: 'craft'
    text: '框架再配 1 个枪械零件才成为完整的“哨兵10”冲锋手枪；框架本身已经是 2 级违禁品'
    source: '据 GunsmithExpansion/Printing.cs:53、203-211；Localization/zh.csv:180、232'
  - type: 'sell'
    text: '在维克丝的板子上标价 600 信用点，随合同 II 与对应资格开放，价格受当晚事件与专长影响'
    source: '据 GunsmithExpansion/NightShop.cs:134、290-301、577-605'
  - type: 'limit'
    text: '打印期间芯片被锁住，印完解锁后可继续留在槽里印下一件'
    source: '据 GunsmithExpansion/FinishPrintingPatch.cs:173-176'
sources:
  - source: '维克丝军械库'
    detail: '夜间军火铺的货架，合同 II 与资格到线后每晚挂 1 枚；标价 600 信用点，芯片本体价值 500'
    probability: '每次到店 1 枚（据 GunsmithExpansion/NightShop.cs:134、577-605）'
related:
  - 'gsx_service_10_frame'
  - 'gsx_service_10'
  - 'gsx_chip_slug_gun'
  - 'gsx_chip_snub_revolver'
  - 'gsx_chip_pouch'
notes: '芯片价 500；框架价值 110、违禁 2 级；材料是 2 个金属锭，打印进度 70 的时长换算待补充（据 GunsmithExpansion/Printing.cs:49-57）。'
---
