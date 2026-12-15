---
item_id: 'gsx_vchip_gl'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机芯片槽：进度 60，同时投入 2 块金属锭和 2 块废金属，产出 2 个原版 25毫米下挂式榴弹发射器；芯片标了 metal，打印机必须先装金属打印模组，但不要求数控模组。'
    source: '据 GunsmithExpansion/VanillaChips.cs:211-223、GunsmithExpansion/VanillaChips.cs:338-361、Localization/zh.csv:214'
  - type: 'use'
    text: '它是五张原版配件芯片里唯一标 metal 的一枚：图标用 printer_chip4 而非 printer_chip2，也是这组里唯一卡金属打印模组门槛的；成品在 mod 的配件适配提示里只列“和平使者”重型冲锋枪（GAME_SMG）。'
    source: '据 GunsmithExpansion/VanillaChips.cs:222、GunsmithExpansion/VanillaChips.cs:352、GunsmithExpansion/VanillaChips.cs:358、GunsmithExpansion/AttachmentInfo.cs:10、GunsmithExpansion/AttachmentInfo.cs:25'
  - type: 'limit'
    text: '只要求金属打印模组，不挂 PRINTER_FRAME_CHIP_TAG；批量数控模组只给框架芯片加量，对这张配件芯片无效，一次固定 2 个榴弹发射器。'
    source: '据 GunsmithExpansion/VanillaChips.cs:373-393、GunsmithExpansion/FinishPrintingPatch.cs:35-39、GunsmithExpansion/FinishPrintingPatch.cs:58-73'
  - type: 'sell'
    text: '军械库末页 3 级货，基准价 600，是五张原版配件芯片里最贵的一张（其余四张 300）；带 PRINTER_CHIP_TAG 跳过保值检查，订单簿与人脉折扣照叠，最低 75 折 450。'
    source: '据 GunsmithExpansion/NightShop.cs:200-204、GunsmithExpansion/NightShop.cs:302-330、GunsmithExpansion/VanillaChips.cs:221'
sources:
  - source: '维克丝的军械库'
    detail: '货架最后一组的游戏物品芯片，库存等级 3，合同 III 与对应资格到线才挂板；基准价 600，本体价值 500。她同页卖做它要用的金属打印模组，标价 450。（据 GunsmithExpansion/NightShop.cs:131、GunsmithExpansion/NightShop.cs:201、GunsmithExpansion/NightShop.cs:550-612、GunsmithExpansion/VanillaChips.cs:221）'
related:
  - 'gsx_vchip_bipod'
  - 'gsx_vchip_grip'
  - 'gsx_vchip_stock'
  - 'gsx_vchip_short_stock'
  - 'gsx_chip_pouch'
notes: '价格 500、占 1×1、无品类；图标用 Items/items_tool 的 printer_chip4（metal=true），短描述是原版 item_printer_chip_desc（据 GunsmithExpansion/VanillaChips.cs:221-222、GunsmithExpansion/VanillaChips.cs:352-355）。枪匠手册把它归入游戏物品芯片，按件算比原版卖家贵，一枚得印好几轮才回本（据 Localization/zh.csv:997-999）。'
---
