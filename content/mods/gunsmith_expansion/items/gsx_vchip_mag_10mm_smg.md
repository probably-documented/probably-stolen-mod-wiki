---
item_id: 'gsx_vchip_mag_10mm_smg'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '芯片插进打印机芯片槽，投 4 块废金属（scrap_metal），进度 36，打完得到 2 只原版 10 毫米冲锋枪弹匣（mag_10mm_smg）；带 metal 标记，要装金属打印模组，不需要数控模组。'
    source: '据 GunsmithExpansion/VanillaChips.cs:172-180、GunsmithExpansion/VanillaChips.cs:338-360'
  - type: 'use'
    text: '成品是 20 发装原版弹匣，物品描述写明专为“和平使者”重型冲锋枪制造；mod 的实际放行名单是原版 smg 与 gsx_carbine（“远瞻”卡宾枪），别的 10 毫米手枪即使有弹匣槽也不收。'
    source: '据 GunsmithExpansion/AttachmentInfo.cs:10、GunsmithExpansion/AttachmentInfo.cs:33、GunsmithExpansion/AttachmentInfo.cs:122-132、GunsmithExpansion/ReservedMods.cs:13、GunsmithExpansion/ReservedMods.cs:33；原版本地化 item_mag_10mm_smg_desc'
  - type: 'limit'
    text: '它占弹匣槽，同一把枪只能装一只弹匣，20/35/150 发三枚同槽互斥；PRINTER_CHIP_TAG 让这枚芯片吃维克丝的折扣，同时不触发压制机或近战芯片的批量追加。'
    source: '据 GunsmithExpansion/Guns.cs:204、GunsmithExpansion/NightShop.cs:303-330、GunsmithExpansion/FinishPrintingPatch.cs:58-73'
  - type: 'sell'
    text: '库存等级 3，要合同 III 与三级资格才挂板，基准价 360；手册注明冲锋枪配件芯片留到合同 III 才上架。'
    source: '据 GunsmithExpansion/NightShop.cs:197、GunsmithExpansion/NightShop.cs:550-615、Localization/zh.csv:997'
sources:
  - source: '维克丝的军械库'
    detail: '库存等级 3 的金属芯片，合同 III 与三级资格到位后每晚挂 1 枚，基准价 360；芯片价值 300。（据 GunsmithExpansion/NightShop.cs:197、GunsmithExpansion/NightShop.cs:550-615、GunsmithExpansion/VanillaChips.cs:178）'
    probability: '每晚 1 枚（据 GunsmithExpansion/NightShop.cs:550-615）'
related:
  - 'gsx_vchip_mag_10mm_smg_high'
  - 'gsx_vchip_mag_10mm_smg_box'
  - 'gsx_carbine'
  - 'gsx_chip_pouch'
notes: '价格 300、图标用金属芯片 printer_chip4（据 GunsmithExpansion/VanillaChips.cs:172-180、GunsmithExpansion/VanillaChips.cs:350-360）。4 块废金属按她店里 13 一块算 52，一轮出 2 只 20 发弹匣；她标 360，比芯片价值高 60（据 GunsmithExpansion/NightShop.cs:101、GunsmithExpansion/NightShop.cs:197）。'
---
