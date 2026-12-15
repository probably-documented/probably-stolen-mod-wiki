---
item_id: 'gsx_vchip_bipod'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机的芯片槽开工：进度 24，一次消耗 3 块废金属，产出 2 个原版两脚架；废金属路线，打印机不必装金属打印模组，也不要求数控模组。'
    source: '据 GunsmithExpansion/VanillaChips.cs:203-210、GunsmithExpansion/VanillaChips.cs:338-361、Localization/zh.csv:214'
  - type: 'use'
    text: '造出来的是原版下挂配件两脚架；mod 的配件适配提示把它归在 GAME_SMG，只列“和平使者”重型冲锋枪这一种适配枪型。'
    source: '据 GunsmithExpansion/AttachmentInfo.cs:10、GunsmithExpansion/AttachmentInfo.cs:24、GunsmithExpansion/AttachmentInfo.cs:122-160'
  - type: 'limit'
    text: '它没有 PRINTER_FRAME_CHIP_TAG，装批量数控模组不会给它加量：AddExtras 只处理复装机与近战，这张芯片每次固定出 2 个两脚架。'
    source: '据 GunsmithExpansion/FinishPrintingPatch.cs:35-39、GunsmithExpansion/FinishPrintingPatch.cs:58-73、GunsmithExpansion/VanillaChips.cs:350-361'
  - type: 'sell'
    text: '维克丝军械库末页的 3 级货，基准价 300，要合同 III 与三级资格；芯片带 PRINTER_CHIP_TAG 直接跳过保值检查，订单簿与黑市人脉折扣照叠，最低 75 折 225。'
    source: '据 GunsmithExpansion/NightShop.cs:184-185、GunsmithExpansion/NightShop.cs:200、GunsmithExpansion/NightShop.cs:302-330'
sources:
  - source: '维克丝的军械库'
    detail: '货架最后一组的游戏物品芯片，库存等级 3，合同 III 与对应资格到线才挂板；基准价 300，本体价值 250。（据 GunsmithExpansion/NightShop.cs:200、GunsmithExpansion/NightShop.cs:550-612、GunsmithExpansion/VanillaChips.cs:209、GunsmithExpansion/VanillaChips.cs:355）'
related:
  - 'gsx_vchip_gl'
  - 'gsx_vchip_grip'
  - 'gsx_vchip_stock'
  - 'gsx_vchip_short_stock'
  - 'gsx_chip_pouch'
notes: '价格 250、占 1×1、无品类；贴图沿用原版 Items/items_tool 的 printer_chip2，短描述是原版 item_printer_chip_desc（据 GunsmithExpansion/VanillaChips.cs:209、GunsmithExpansion/VanillaChips.cs:352-355）。枪匠手册把这组配件芯片列在“游戏物品芯片”：等级同原版卖家，冲锋枪与霰弹枪配件在 III 级，并提醒按件算游戏里的卖家仍更便宜（据 GunsmithExpansion/Guide.cs:195-200、Localization/zh.csv:996-999）。'
---
