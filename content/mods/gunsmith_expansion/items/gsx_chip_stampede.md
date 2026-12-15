---
item_id: 'gsx_chip_stampede'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机的芯片槽：进度 135，吃 1 块金属锭加 7 块废金属，做出 1 个奔牛打印框架；机器要同时带金属打印模组与数控模组，且投入格里的金属锭全部为完美纯度（GSX_PERFECT_INGOTS），否则不开工。'
    source: '据 GunsmithExpansion/Printing.cs:110-122、GunsmithExpansion/Printing.cs:208-231、GunsmithExpansion/RareMaterials.cs:89-163'
  - type: 'use'
    text: '芯片带 PRINTER_CHIP_TAG 与 PRINTER_FRAME_CHIP_TAG；每装一枚批量数控模组，同一次打印多出 1 个框架、材料不变，溢出的框架会先落进店铺，店铺也放不下就留在机器里等空位。'
    source: '据 GunsmithExpansion/Printing.cs:214-217、GunsmithExpansion/FinishPrintingPatch.cs:35-50、GunsmithExpansion/FinishPrintingPatch.cs:103-132、GunsmithExpansion/Production.cs:507-578'
  - type: 'limit'
    text: '不完美纯度的金属锭既凑不满材料，也会让打印机的完美锭标记熄灭，整轮打印直接卡住；维克丝货架上不卖这张芯片。'
    source: '据 GunsmithExpansion/RareMaterials.cs:107-114、GunsmithExpansion/RareMaterials.cs:132-164、GunsmithExpansion/NightShop.cs:138-182、Localization/zh.csv:635'
sources:
  - source: '首次拆解奔牛'
    detail: '用螺丝刀拆解一把奔牛时，如果存档里还没拿过这张芯片，会额外掉出 1 枚奔牛框架芯片并记下一次性标记；拆解同时返 2 个枪械零件与 3 块废金属。（据 GunsmithExpansion/Workshop.cs:114-120、GunsmithExpansion/Workshop.cs:256-280、GunsmithExpansion/RareMaterials.cs:62-78）'
    probability: '每个存档每种高端枪仅第一次拆解时 1 枚（据 GunsmithExpansion/RareMaterials.cs:64-76）'
related:
  - 'gsx_stampede_frame'
  - 'gsx_stampede'
  - 'gsx_chip_lancet'
  - 'gsx_chip_bastion'
  - 'gsx_module_cnc_series'
  - 'gsx_chip_pouch'
notes: '芯片价值 1300、贴图沿用 Items/items_tool 的 printer_chip_pistol；成品框架价值 300、占 7×3、违禁 3 级（据 GunsmithExpansion/Printing.cs:110-122、GunsmithExpansion/Printing.cs:197-213）。奔牛本体价值 720、违禁 3 级，维克丝 3 级货标价 1560（据 GunsmithExpansion/Guns.cs:154、GunsmithExpansion/NightShop.cs:92）。完美纯度金属锭可由密封武器箱 10% 追加 1 个、或维克丝 3 级 950 的带追踪器的包裹开出的 4 个拿到（据 GunsmithExpansion/RareMaterials.cs:196-210、GunsmithExpansion/RareMaterials.cs:225-236、GunsmithExpansion/NightShop.cs:117）。'
---
