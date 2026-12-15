---
item_id: 'gsx_vchip_mag_10mm_smg_box'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机芯片槽，放 1 块金属锭和 1 块废金属（metal_ingot + scrap_metal），进度 60，完成后得到 2 只原版 10 毫米冲锋枪箱式弹匣（mag_10mm_smg_box）；带 metal 标记，需要金属打印模组，数控模组不必装。'
    source: '据 GunsmithExpansion/VanillaChips.cs:190-202、GunsmithExpansion/VanillaChips.cs:338-360'
  - type: 'use'
    text: '成品是 150 发装的原版箱式弹匣，容量是基础弹匣的 7.5 倍、大容量弹匣的近 4.3 倍；原版描述写明专为“和平使者”重型冲锋枪制造，mod 的适配名单还包含 gsx_carbine（“远瞻”卡宾枪）。'
    source: '据 GunsmithExpansion/AttachmentInfo.cs:10、GunsmithExpansion/AttachmentInfo.cs:35、GunsmithExpansion/AttachmentInfo.cs:122-132、GunsmithExpansion/ReservedMods.cs:13、GunsmithExpansion/ReservedMods.cs:35；原版本地化 item_mag_10mm_smg_box_desc'
  - type: 'limit'
    text: '它占弹匣槽，与另外两档冲锋枪弹匣互斥；芯片本身可反复使用，PRINTER_CHIP_TAG 让它跳过贴价保护、享受订单簿和黑市人脉的折扣，但批量模组不会追加产出。'
    source: '据 GunsmithExpansion/Guns.cs:204、GunsmithExpansion/VanillaChips.cs:350-360、GunsmithExpansion/NightShop.cs:303-330、GunsmithExpansion/FinishPrintingPatch.cs:58-73'
  - type: 'sell'
    text: '合同 III 与三级资格到位后她每晚挂板 1 枚，基准价 480；是这三枚冲锋枪弹匣芯片里最贵的，芯片价值 400。'
    source: '据 GunsmithExpansion/NightShop.cs:199、GunsmithExpansion/NightShop.cs:550-615、GunsmithExpansion/VanillaChips.cs:200'
sources:
  - source: '维克丝的军械库'
    detail: '库存等级 3 的金属芯片，合同 III 与三级资格齐了才上板；基准价 480，芯片价值 400，只卖不收。（据 GunsmithExpansion/NightShop.cs:199、GunsmithExpansion/NightShop.cs:550-615、GunsmithExpansion/VanillaChips.cs:200）'
    probability: '每晚 1 枚（据 GunsmithExpansion/NightShop.cs:550-615）'
related:
  - 'gsx_vchip_mag_10mm_smg'
  - 'gsx_vchip_mag_10mm_smg_high'
  - 'gsx_carbine'
  - 'gsx_chip_pouch'
notes: '价格 400、图标用金属芯片 printer_chip4（据 GunsmithExpansion/VanillaChips.cs:190-202、GunsmithExpansion/VanillaChips.cs:350-360）。1 块金属锭加 1 块废金属按她店里算 65+13=78，一轮出 2 只 150 发箱式弹匣；进度 60 是本批十枚原版配件芯片里最长的，她标 480，比芯片价值高 80（据 GunsmithExpansion/NightShop.cs:95、GunsmithExpansion/NightShop.cs:101、GunsmithExpansion/NightShop.cs:199）。'
---
