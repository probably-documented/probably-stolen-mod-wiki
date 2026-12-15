---
item_id: 'gsx_chip_bastion'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机的芯片槽：进度 145，吃 2 块金属锭，做出 1 个堡垒打印框架；打印机必须带金属打印模组与数控模组，并且投入格里的金属锭全部为完美纯度（GSX_PERFECT_INGOTS），缺任一条件都不开工。'
    source: '据 GunsmithExpansion/Printing.cs:123-131、GunsmithExpansion/Printing.cs:208-231、GunsmithExpansion/RareMaterials.cs:89-163'
  - type: 'use'
    text: '芯片带 PRINTER_CHIP_TAG 与 PRINTER_FRAME_CHIP_TAG；每装一枚批量数控模组，同一次打印多出 1 个框架、材料不变，溢出的框架先落进店铺，店铺也放不下就留在机器里等下一晚。'
    source: '据 GunsmithExpansion/Printing.cs:214-217、GunsmithExpansion/FinishPrintingPatch.cs:35-50、GunsmithExpansion/FinishPrintingPatch.cs:103-132、GunsmithExpansion/Production.cs:507-578'
  - type: 'limit'
    text: '投入格里混进任何非完美纯度金属锭，完美锭标记就会熄灭，材料也不承认非完美锭，打印无法启动；维克丝的货架上没有这张芯片。'
    source: '据 GunsmithExpansion/RareMaterials.cs:107-114、GunsmithExpansion/RareMaterials.cs:132-164、GunsmithExpansion/NightShop.cs:138-182、Localization/zh.csv:635'
sources:
  - source: '首次拆解堡垒'
    detail: '用螺丝刀拆解一把堡垒时，如果存档还没拿过这张芯片，会额外掉出 1 枚堡垒框架芯片并记下一次性标记；拆解同时返 3 个枪械零件与 2 块废金属。（据 GunsmithExpansion/Workshop.cs:121-128、GunsmithExpansion/Workshop.cs:256-280、GunsmithExpansion/RareMaterials.cs:62-78）'
    probability: '每个存档每种高端枪仅第一次拆解时 1 枚（据 GunsmithExpansion/RareMaterials.cs:64-76）'
related:
  - 'gsx_bastion_frame'
  - 'gsx_bastion'
  - 'gsx_chip_lancet'
  - 'gsx_chip_stampede'
  - 'gsx_module_cnc_series'
  - 'gsx_chip_pouch'
notes: '芯片价值 1450、贴图沿用 Items/items_tool 的 printer_chip_pistol；成品框架价值 335、占 9×3、违禁 3 级（据 GunsmithExpansion/Printing.cs:123-131、GunsmithExpansion/Printing.cs:197-213）。堡垒本体价值 800、违禁 3 级，维克丝 3 级货标价 1740（据 GunsmithExpansion/Guns.cs:155、GunsmithExpansion/NightShop.cs:93）。完美纯度金属锭也能从维克丝 3 级 950 的带追踪器的包裹里一次拿到 4 个（据 GunsmithExpansion/NightShop.cs:117、GunsmithExpansion/RareMaterials.cs:196-210、Localization/zh.csv:625）。'
---
