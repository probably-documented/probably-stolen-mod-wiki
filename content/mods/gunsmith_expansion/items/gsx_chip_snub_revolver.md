---
item_id: 'gsx_chip_snub_revolver'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '装进 3D 打印机的芯片槽，打印机还要有金属打印模组和计算机数控模组；放 2 个金属锭、进度 80 打完后得到 1 个“斗牛犬”短管左轮打印框架'
    source: '据 GunsmithExpansion/Printing.cs:76-84、222-231'
  - type: 'craft'
    text: '框架再装 1 个枪械零件才成为完整的“斗牛犬”短管左轮；框架是 3 级违禁品，成品枪也是 3 级'
    source: '据 GunsmithExpansion/Printing.cs:80、117、203-211；Localization/zh.csv:180'
  - type: 'sell'
    text: '在维克丝的板子上标价 780 信用点，要合同 III 与对应资格才会挂出来'
    source: '据 GunsmithExpansion/NightShop.cs:139、577-605'
  - type: 'limit'
    text: '芯片在打印时被锁住，印完解锁，可以留在槽里反复使用'
    source: '据 GunsmithExpansion/FinishPrintingPatch.cs:173-176'
sources:
  - source: '维克丝军械库'
    detail: '夜间军火铺的货架，合同 III 与资格到线后每晚挂 1 枚；标价 780 信用点，芯片本体价值 650'
    probability: '每次到店 1 枚（据 GunsmithExpansion/NightShop.cs:139、577-605）'
related:
  - 'gsx_snub_revolver_frame'
  - 'gsx_snub_revolver'
  - 'gsx_chip_service_10'
  - 'gsx_chip_slug_gun'
  - 'gsx_chip_pouch'
notes: '芯片价 650；框架价值 150、违禁 3 级；材料 2 个金属锭、进度 80，时长换算待补充（据 GunsmithExpansion/Printing.cs:76-84、117）。'
---
