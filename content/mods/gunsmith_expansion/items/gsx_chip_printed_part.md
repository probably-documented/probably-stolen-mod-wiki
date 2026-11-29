---
item_id: 'gsx_chip_printed_part'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '装进 3D 打印机的芯片槽，放 1 卷 3D 打印耗材、进度 20 打完后一次得到 3 个塑料枪械零件；这条塑料路线不需要金属打印模组或数控模组'
    source: '据 GunsmithExpansion/Printing.cs:126-133、236-246'
  - type: 'limit'
    text: '芯片在打印期间被锁住，印完自动解锁，可以继续留在芯片槽里印下一批'
    source: '据 GunsmithExpansion/FinishPrintingPatch.cs:173-176'
  - type: 'sell'
    text: '在维克丝的板子上标价 250 信用点，合同 I 与对应资格达到后每晚挂 1 枚'
    source: '据 GunsmithExpansion/NightShop.cs:140、577-605'
sources:
  - source: '维克丝军械库'
    detail: '夜间军火铺的货架，合同 I 起就能买；标价 250 信用点，芯片本体价值 210'
    probability: '每次到店 1 枚（据 GunsmithExpansion/NightShop.cs:140、577-605）'
related:
  - 'gsx_printed_part'
  - 'gsx_pocket_pistol'
  - 'gsx_compact_smg'
  - 'gsx_module_nozzle'
  - 'gsx_chip_pouch'
notes: '芯片价 210；产出的 3 个塑料枪械零件各值 12，合计 36；零件能把塑料打印枪修到“良好”，修不到更高（据 GunsmithExpansion/PrintedParts.cs:9-11、37-70；Localization/zh.csv:462）。'
---
