---
item_id: 'gsx_vchip_mag_10mm_smg_high'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '打印芯片槽配方：进度 48，投入 1 块金属锭（metal_ingot），一次产出 2 只原版大容量 10 毫米冲锋枪弹匣（mag_10mm_smg_high）；metal 为 true，打印机需装金属打印模组，不要求数控模组。'
    source: '据 GunsmithExpansion/VanillaChips.cs:181-189、GunsmithExpansion/VanillaChips.cs:338-360'
  - type: 'use'
    text: '成品是 35 发装的原版弹匣，比基础 20 发弹匣多 15 发；原版为“和平使者”重型冲锋枪设计，mod 额外放行 gsx_carbine（“远瞻”卡宾枪），适配名单与 20 发、150 发两枚相同。'
    source: '据 GunsmithExpansion/AttachmentInfo.cs:10、GunsmithExpansion/AttachmentInfo.cs:34、GunsmithExpansion/AttachmentInfo.cs:122-132、GunsmithExpansion/ReservedMods.cs:13、GunsmithExpansion/ReservedMods.cs:34；原版本地化 item_mag_10mm_smg_high_desc'
  - type: 'limit'
    text: '和同系列弹匣共用同一个弹匣槽，一把枪一次只能装其中一只；芯片不属于压制机或近战武器，批量模组不会额外多给弹匣。'
    source: '据 GunsmithExpansion/Guns.cs:204、GunsmithExpansion/FinishPrintingPatch.cs:58-73、GunsmithExpansion/Workshop.cs:793-805'
  - type: 'sell'
    text: '合同 III 与三级资格达标后上架，标价 420；这枚是 20/35/150 发三件里的中间档，芯片价值 350，比基础弹匣芯片贵 50。'
    source: '据 GunsmithExpansion/NightShop.cs:198、GunsmithExpansion/NightShop.cs:550-615、GunsmithExpansion/VanillaChips.cs:187'
sources:
  - source: '维克丝的军械库'
    detail: '库存等级 3 的芯片，合同 III 与三级资格齐了才挂板，每晚 1 枚，基准价 420；货板只卖不收。（据 GunsmithExpansion/NightShop.cs:198、GunsmithExpansion/NightShop.cs:550-615）'
    probability: '每晚 1 枚（据 GunsmithExpansion/NightShop.cs:550-615）'
related:
  - 'gsx_vchip_mag_10mm_smg'
  - 'gsx_vchip_mag_10mm_smg_box'
  - 'gsx_carbine'
  - 'gsx_chip_pouch'
notes: '价格 350、图标用金属芯片 printer_chip4（据 GunsmithExpansion/VanillaChips.cs:181-189、GunsmithExpansion/VanillaChips.cs:350-360）。1 块金属锭按她店里 65 算，一轮出 2 只 35 发弹匣；她标 420，比芯片价值高 70（据 GunsmithExpansion/NightShop.cs:95、GunsmithExpansion/NightShop.cs:198）。'
---
