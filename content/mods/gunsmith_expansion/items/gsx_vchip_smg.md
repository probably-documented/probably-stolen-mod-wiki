---
item_id: 'gsx_vchip_smg'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进芯片槽：进度 100，投入金属锭 2 块与废金属 1 块，产出 1 个“和平使者”重型冲锋枪打印框架（gsx_vframe_smg）；要求打印机装着金属打印模组与计算机数控模组。'
    source: '据 GunsmithExpansion/VanillaChips.cs:269-281、GunsmithExpansion/VanillaChips.cs:373-393、Localization/zh.csv:195'
  - type: 'use'
    text: '带 PRINTER_FRAME_CHIP_TAG，吃批量数控模组：每装一枚 gsx_module_cnc_series 多出 1 个框架、投入不变；溢出框架先落店铺，再放不下就留在机器里等下一晚。'
    source: '据 GunsmithExpansion/FinishPrintingPatch.cs:35-50、GunsmithExpansion/FinishPrintingPatch.cs:75-133、GunsmithExpansion/Production.cs:507-578、Localization/zh.csv:218'
  - type: 'limit'
    text: '普通金属锭与废金属就能开工，不需要完美纯度（GSX_PERFECT_INGOTS 只挂在柳叶刀、奔牛、堡垒三把高端枪的芯片上）；手册提醒框架还要再配一个枪械零件才成枪。'
    source: '据 GunsmithExpansion/VanillaChips.cs:386-390、GunsmithExpansion/Printing.cs:218-221、GunsmithExpansion/RareMaterials.cs:53-60、Localization/zh.csv:195'
  - type: 'sell'
    text: '军械库末页 3 级货，合同 III 与三级资格到位才挂板，基准价 900（芯片价值 750 的 1.2 倍）；跳过保值检查，折扣最低 75 折 675。'
    source: '据 GunsmithExpansion/NightShop.cs:186、GunsmithExpansion/NightShop.cs:302-330、Localization/zh.csv:998'
sources:
  - source: '维克丝的军械库'
    detail: '货架最后一组的游戏物品芯片，库存等级 3，合同 III 与对应资格到线才挂板；基准价 900，本体价值 750。（据 GunsmithExpansion/NightShop.cs:186、GunsmithExpansion/NightShop.cs:550-612、GunsmithExpansion/VanillaChips.cs:278、GunsmithExpansion/VanillaChips.cs:385、Localization/zh.csv:998）'
related:
  - 'gsx_vframe_smg'
  - 'gsx_vchip_glock_receiver'
  - 'gsx_vchip_shotgun'
  - 'gsx_module_cnc_series'
  - 'gsx_chip_pouch'
notes: '价格 750、占 1×1、无品类，图标沿用原版 printer_chip_pistol；成品框架价值 170、占 7×3、违禁 3 级（据 GunsmithExpansion/VanillaChips.cs:278-280、GunsmithExpansion/VanillaChips.cs:375、Localization/zh.csv:193、Recipes/sprites.txt:2215）。描述按 chip_frame_desc 拼出“金属锭 x2, 废金属 x1”；手册说按件算游戏里的原版卖家更便宜，一枚芯片要印好几次才回本（据 Localization/zh.csv:195、Localization/zh.csv:998-999）。'
---
