---
item_id: 'gsx_vchip_short_stock'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '进度 30，一次消耗 2 卷 3D 打印耗材，产出 2 个原版“小圆盾”枪托；比“守护者”枪托少用 2 块废金属，全走塑料，不卡金属打印模组。'
    source: '据 GunsmithExpansion/VanillaChips.cs:244-251、GunsmithExpansion/VanillaChips.cs:352-361、Localization/zh.csv:214'
  - type: 'use'
    text: '原版“小圆盾”枪托在 mod 的配件提示里与“守护者”同属 GAME_STOCK，可装“和平使者”重型冲锋枪和“壁垒”双动式霰弹枪；mod 自家折叠枪托是另一件东西（gsx_folding_stock）。'
    source: '据 GunsmithExpansion/AttachmentInfo.cs:18、GunsmithExpansion/AttachmentInfo.cs:37、GunsmithExpansion/AttachmentInfo.cs:122-160、GunsmithExpansion/GunMods.cs:54'
  - type: 'limit'
    text: '没有 PRINTER_FRAME_CHIP_TAG，批量数控模组不生效，每次固定 2 个；手册也提醒这东西按件算还是游戏原版卖家更便宜，芯片要印好几轮才回本。'
    source: '据 GunsmithExpansion/FinishPrintingPatch.cs:35-39、GunsmithExpansion/FinishPrintingPatch.cs:58-73、Localization/zh.csv:999'
  - type: 'sell'
    text: '军械库末页 3 级货，基准价 300（本体价值 250）；芯片跳过保值检查，订单簿与黑市人脉折扣可用，最低 75 折 225。'
    source: '据 GunsmithExpansion/NightShop.cs:204、GunsmithExpansion/NightShop.cs:302-330'
sources:
  - source: '维克丝的军械库'
    detail: '货架最后一组的游戏物品芯片，库存等级 3，合同 III 与对应资格到线才挂板；基准价 300，本体价值 250。（据 GunsmithExpansion/NightShop.cs:204、GunsmithExpansion/NightShop.cs:550-612、GunsmithExpansion/VanillaChips.cs:250、GunsmithExpansion/VanillaChips.cs:355）'
related:
  - 'gsx_vchip_stock'
  - 'gsx_vchip_grip'
  - 'gsx_vchip_bipod'
  - 'gsx_folding_stock'
  - 'gsx_modchip_folding_stock'
  - 'gsx_chip_pouch'
notes: '价格 250、占 1×1、无品类；图标沿用 printer_chip2，短描述是原版 item_printer_chip_desc（据 GunsmithExpansion/VanillaChips.cs:247-250、GunsmithExpansion/VanillaChips.cs:352-355）。与“守护者”枪托同价同为 2 个产出，区别只在 2 卷耗材对 1 卷耗材加 2 块废金属（据 GunsmithExpansion/VanillaChips.cs:232-251）。'
---
