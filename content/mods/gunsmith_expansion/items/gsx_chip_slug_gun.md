---
item_id: 'gsx_chip_slug_gun'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '装进 3D 打印机的芯片槽，同时要求打印机装着金属打印模组和计算机数控模组；放 1 个金属锭、进度 65 打完后得到 1 个“喇叭管”霰弹枪打印框架'
    source: '据 GunsmithExpansion/Printing.cs:42-47、222-231'
  - type: 'craft'
    text: '打印框架还要再装 1 个枪械零件才成为完整的“喇叭管”霰弹枪；框架本身带 2 级违禁标记，不能直接使用'
    source: '据 GunsmithExpansion/Printing.cs:203-211；Localization/zh.csv:180、232'
  - type: 'sell'
    text: '在维克丝的板子上标价 480 信用点，随合同 II 与对应资格开放；她的价格还会按当晚事件和专长增减'
    source: '据 GunsmithExpansion/NightShop.cs:133、290-301、577-605'
  - type: 'limit'
    text: '芯片只在打印期间被锁住，印完自动解锁，可以留在芯片槽里接着印下一件'
    source: '据 GunsmithExpansion/FinishPrintingPatch.cs:173-176'
sources:
  - source: '维克丝军械库'
    detail: '夜间军火铺的货架，合同 II 且资格到线后每晚挂 1 枚；标价 480 信用点，芯片本体价值 400，多出的部分是她的加价'
    probability: '每次到店 1 枚（据 GunsmithExpansion/NightShop.cs:133、577-605）'
related:
  - 'gsx_slug_gun_frame'
  - 'gsx_slug_gun'
  - 'gsx_chip_service_10'
  - 'gsx_chip_snub_revolver'
  - 'gsx_chip_pouch'
notes: '芯片价 400；框架价值 100、违禁 2 级；打印进度 65 只是相对值，换算成游戏内时长待补充（据 GunsmithExpansion/Printing.cs:42-47）。'
---
