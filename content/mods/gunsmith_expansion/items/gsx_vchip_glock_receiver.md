---
item_id: 'gsx_vchip_glock_receiver'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进芯片槽：进度 70，投入金属锭 1 块、3D 打印耗材 3 卷，产出 1 个哨兵3型打印框架（gsx_vframe_glock_receiver）；打印机必须同时装金属打印模组与计算机数控模组。'
    source: '据 GunsmithExpansion/VanillaChips.cs:257-268、GunsmithExpansion/VanillaChips.cs:373-393、Localization/zh.csv:195'
  - type: 'use'
    text: '带 PRINTER_CHIP_TAG 与 PRINTER_FRAME_CHIP_TAG；每装一枚批量数控模组（gsx_module_cnc_series）同一次打印多出 1 个框架、材料不变，输出槽放不下的先落进店里，店里也放不下就留在机器里等下一晚。'
    source: '据 GunsmithExpansion/FinishPrintingPatch.cs:35-50、GunsmithExpansion/FinishPrintingPatch.cs:75-133、GunsmithExpansion/Production.cs:507-578、Localization/zh.csv:218'
  - type: 'limit'
    text: '不挂 GSX_PERFECT_INGOTS：和三张高端 mod 枪芯片不同，投入普通金属锭也能开工；芯片本身没有限量耐久，打完可留在槽里继续印。'
    source: '据 GunsmithExpansion/VanillaChips.cs:386-390、GunsmithExpansion/Printing.cs:218-221、GunsmithExpansion/RareMaterials.cs:53-60、GunsmithExpansion/LimitedChip.cs:144-156'
  - type: 'sell'
    text: '军械库末页 2 级货，合同 II 与二级资格到位后挂板，基准价 600（芯片价值 500 的 1.2 倍）；芯片跳过保值检查，订单簿与黑市人脉折扣照叠，最低 75 折 450。'
    source: '据 GunsmithExpansion/NightShop.cs:187、GunsmithExpansion/NightShop.cs:302-330、Localization/zh.csv:998'
sources:
  - source: '维克丝的军械库'
    detail: '货架最后一组的游戏物品芯片，库存等级 2，合同 II 与对应资格到线才挂板；基准价 600，本体价值 500。同组三张框架芯片里只有它是 II 级，另外两张是 III 级。（据 GunsmithExpansion/NightShop.cs:185-187、GunsmithExpansion/NightShop.cs:550-612、GunsmithExpansion/VanillaChips.cs:265、GunsmithExpansion/VanillaChips.cs:385、Localization/zh.csv:998）'
related:
  - 'gsx_vframe_glock_receiver'
  - 'gsx_vchip_smg'
  - 'gsx_vchip_shotgun'
  - 'gsx_module_cnc_series'
  - 'gsx_chip_pouch'
notes: '价格 500、占 1×1、无品类，图标沿用原版 printer_chip_pistol；成品框架价值 120、占 4×3、违禁 2 级（据 GunsmithExpansion/VanillaChips.cs:265-267、GunsmithExpansion/VanillaChips.cs:375、Localization/zh.csv:193、Recipes/sprites.txt:2103）。描述按 chip_frame_desc 拼出“金属锭 x1, 3D打印耗材 x3”；所需模组可在她那里买，金属打印模组 450、计算机数控模组 600（据 GunsmithExpansion/NightShop.cs:131-132、Localization/zh.csv:195）。'
---
