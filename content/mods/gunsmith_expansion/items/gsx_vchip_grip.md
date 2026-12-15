---
item_id: 'gsx_vchip_grip'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '进度 24，一次投 2 卷 3D 打印耗材，产出 2 个原版前握把；塑料配方，不要求金属打印模组，图标也是塑料芯片用的 printer_chip2。'
    source: '据 GunsmithExpansion/VanillaChips.cs:224-231、GunsmithExpansion/VanillaChips.cs:352-361、Localization/zh.csv:214'
  - type: 'use'
    text: 'mod 的配件提示把原版前握把标为可装“和平使者”重型冲锋枪与“壁垒”双动式霰弹枪（GAME_GRIP）；它和 mod 自家的斜握把（gsx_angled_grip 与对应芯片 gsx_modchip_angled_grip）是两条产品线，别把芯片弄混。'
    source: '据 GunsmithExpansion/AttachmentInfo.cs:12、GunsmithExpansion/AttachmentInfo.cs:26、GunsmithExpansion/AttachmentInfo.cs:122-160、GunsmithExpansion/GunMods.cs:52'
  - type: 'limit'
    text: '没有 PRINTER_FRAME_CHIP_TAG，装批量数控模组也不会多出前握把；AddExtras 只给复装机与近战追加产物，这张固定一次 2 个。'
    source: '据 GunsmithExpansion/FinishPrintingPatch.cs:35-39、GunsmithExpansion/FinishPrintingPatch.cs:58-73、GunsmithExpansion/VanillaChips.cs:350-361'
  - type: 'sell'
    text: '军械库末页 3 级货，基准价 300（本体价值 250）；PRINTER_CHIP_TAG 跳过保值判定，订单簿与黑市人脉折扣可叠，最低 75 折 225。'
    source: '据 GunsmithExpansion/NightShop.cs:202、GunsmithExpansion/NightShop.cs:302-330'
sources:
  - source: '维克丝的军械库'
    detail: '货架最后一组的游戏物品芯片，库存等级 3，合同 III 与对应资格到线才挂板；基准价 300，本体价值 250。（据 GunsmithExpansion/NightShop.cs:202、GunsmithExpansion/NightShop.cs:550-612、GunsmithExpansion/VanillaChips.cs:230、GunsmithExpansion/VanillaChips.cs:355）'
related:
  - 'gsx_vchip_bipod'
  - 'gsx_vchip_stock'
  - 'gsx_vchip_short_stock'
  - 'gsx_angled_grip'
  - 'gsx_modchip_angled_grip'
  - 'gsx_chip_pouch'
notes: '价格 250、占 1×1、无品类；图标沿用原版 printer_chip2，短描述走原版 item_printer_chip_desc（据 GunsmithExpansion/VanillaChips.cs:227-230、GunsmithExpansion/VanillaChips.cs:352-355）。手册把这组 5 张放在“游戏物品芯片”里，并说原版卖家按件更便宜，芯片要印好几次才回本（据 Localization/zh.csv:996-999、GunsmithExpansion/Guide.cs:195-200）。'
---
