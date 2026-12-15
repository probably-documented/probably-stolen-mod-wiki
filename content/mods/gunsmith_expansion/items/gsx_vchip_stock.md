---
item_id: 'gsx_vchip_stock'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '进度 30，投入 1 卷 3D 打印耗材加 2 块废金属，一次出 2 个原版“守护者”枪托；塑料加废料路线，无需金属打印模组，图标为 printer_chip2。'
    source: '据 GunsmithExpansion/VanillaChips.cs:232-243、GunsmithExpansion/VanillaChips.cs:352-361、Localization/zh.csv:214'
  - type: 'use'
    text: 'mod 的配件提示把“守护者”枪托标为冲锋枪与霰弹枪通用（GAME_STOCK：smg、shotgun）；它和 mod 自己的折叠枪托（gsx_folding_stock）不是同一件配件，后者另有芯片 gsx_modchip_folding_stock。'
    source: '据 GunsmithExpansion/AttachmentInfo.cs:18、GunsmithExpansion/AttachmentInfo.cs:36、GunsmithExpansion/AttachmentInfo.cs:122-160、GunsmithExpansion/GunMods.cs:54'
  - type: 'limit'
    text: '与同组的“小圆盾”枪托相比，它多花 2 块废金属只省 1 卷耗材，进度同为 30；批量数控模组对配件芯片无效，不能靠它加量。'
    source: '据 GunsmithExpansion/VanillaChips.cs:232-251、GunsmithExpansion/FinishPrintingPatch.cs:58-73'
  - type: 'sell'
    text: '军械库末页 3 级货，基准价 300，本体价值 250；跳过保值检查，订单簿与黑市人脉折扣照叠，最低 75 折 225。'
    source: '据 GunsmithExpansion/NightShop.cs:203、GunsmithExpansion/NightShop.cs:302-330'
sources:
  - source: '维克丝的军械库'
    detail: '货架最后一组的游戏物品芯片，库存等级 3，合同 III 与对应资格到线才挂板；基准价 300，本体价值 250。（据 GunsmithExpansion/NightShop.cs:203、GunsmithExpansion/NightShop.cs:550-612、GunsmithExpansion/VanillaChips.cs:242、GunsmithExpansion/VanillaChips.cs:355）'
related:
  - 'gsx_vchip_short_stock'
  - 'gsx_vchip_grip'
  - 'gsx_vchip_bipod'
  - 'gsx_folding_stock'
  - 'gsx_modchip_folding_stock'
  - 'gsx_chip_pouch'
notes: '价格 250、占 1×1、无品类；图标 printer_chip2，短描述是原版 item_printer_chip_desc（据 GunsmithExpansion/VanillaChips.cs:238-242、GunsmithExpansion/VanillaChips.cs:352-355）。名字里的 x2 来自 attachment_chip_count_name 模板，产出数就是 2（据 Localization/zh.csv:214、GunsmithExpansion/VanillaChips.cs:208）。'
---
