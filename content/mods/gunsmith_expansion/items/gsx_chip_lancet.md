---
item_id: 'gsx_chip_lancet'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机芯片槽并通电：进度 180，一次消耗 2 个金属锭和 3 个电子元件（普通），打出 1 个柳叶刀打印框架；打印机必须同时装着金属打印模组与数控模组，且投入格里所有金属锭必须是完美纯度（GSX_PERFECT_INGOTS），否则不会开工。'
    source: '据 GunsmithExpansion/Printing.cs:99-110、Printing.cs:208-232、RareMaterials.cs:132-163、zh.csv:630'
  - type: 'use'
    text: '打印机每多装一枚批量数控模组（gsx_module_cnc_series），同一次打印就多出一个柳叶刀框架、材料不变；输出槽放不下的框架会先放进店铺，店铺也放不下就留在打印机里，等哪晚有空位再出来。'
    source: '据 FinishPrintingPatch.cs:40-50、FinishPrintingPatch.cs:90-132、Production.cs:507-578'
  - type: 'limit'
    text: '带 PRINTER_CHIP_TAG 与 PRINTER_FRAME_CHIP_TAG，占 1×1；高端芯片没人卖，零件箱、武器箱、收藏家箱与快递清单表也不含它，唯一来源是每种型号第一次用螺丝刀拆解对应的高端枪（本芯片对应柳叶刀）时额外掉落。'
    source: '据 Printing.cs:208-221、RareMaterials.cs:62-78、Crates.cs:30-94、VexPhone.cs:322-353、NightShop.cs:153-160'
sources:
  - source: '首次拆解柳叶刀'
    detail: '用螺丝刀拆解一把已拥有的柳叶刀，第一次会额外掉出这枚芯片并记下 chip_from_gsx_lancet（每存档一次）；如果柜台放不下芯片就不会记次数，下次拆解还能再拿。芯片既不在军械库货板，也不在零件箱、武器箱或快递清单里。（据 Workshop.cs:256-283、RareMaterials.cs:62-78、ModGunDisassemblyPatch.cs:14-52、NightShop.cs:153-160）'
related:
  - 'gsx_lancet_frame'
  - 'gsx_lancet'
  - 'gsx_module_cnc_series'
  - 'gsx_chip_pouch'
  - 'gsx_tagged_parcel'
  - 'gsx_gunsmith_guide'
notes: '价值 2000、占 1×1；无品类、无违禁；图标沿用原版 Items/items_tool/printer_chip_pistol；芯片价值 2000 是全 mod 最贵的芯片，一次只出 1 个价值 460 的柳叶刀框架，靠批量数控模组加量才划算（据 Printing.cs:99-110、Printing.cs:208-232、FinishPrintingPatch.cs:40-50）。'
---
