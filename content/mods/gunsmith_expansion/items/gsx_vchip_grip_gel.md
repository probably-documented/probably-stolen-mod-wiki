---
item_id: 'gsx_vchip_grip_gel'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '把芯片插进 3D 打印机芯片槽，放 4 卷 3D 打印耗材（printer_plastic），进度 30，完成时产出 2 件原版触感记忆握把凝胶（grip_gel）；不带金属标记，打印机没装金属打印模组也能印。'
    source: '据 GunsmithExpansion/VanillaChips.cs:130-137、GunsmithExpansion/VanillaChips.cs:338-360'
  - type: 'use'
    text: '成品是原版握把凝胶：位于握把表面下方的生物反应凝胶，会细致贴合使用者的手形；GAME_ANY 名单不额外限枪，能不能装由原版握把槽位决定。'
    source: '据 GunsmithExpansion/AttachmentInfo.cs:40-44、GunsmithExpansion/AttachmentInfo.cs:138-180；原版本地化 item_grip_gel_desc'
  - type: 'limit'
    text: '这枚是塑料路线芯片，配方只吃耗材；PRINTER_CHIP_TAG 使它不参与贴价保护，折扣照算，同时不会被弹药或近战批量模组追加产物。'
    source: '据 GunsmithExpansion/VanillaChips.cs:130-137、GunsmithExpansion/VanillaChips.cs:350-360、GunsmithExpansion/NightShop.cs:303-330、GunsmithExpansion/FinishPrintingPatch.cs:58-73'
  - type: 'sell'
    text: '在维克丝的军械库按合同 II 上板，标价 360；一轮 4 卷耗材按她店里 16 一卷算要 64，正好出 2 件凝胶。'
    source: '据 GunsmithExpansion/NightShop.cs:193、GunsmithExpansion/NightShop.cs:109、GunsmithExpansion/VanillaChips.cs:130-137'
sources:
  - source: '维克丝的军械库'
    detail: '库存等级 2，合同 II 与二级资格齐了才上板；基准价 360，芯片本体值 300，每晚 1 枚。（据 GunsmithExpansion/NightShop.cs:193、GunsmithExpansion/NightShop.cs:550-615、GunsmithExpansion/VanillaChips.cs:136）'
    probability: '每晚 1 枚（据 GunsmithExpansion/NightShop.cs:550-615）'
related:
  - 'gsx_vchip_ammo_display'
  - 'gsx_vchip_match_barrel'
  - 'gsx_angled_grip'
  - 'gsx_chip_pouch'
notes: '价格 300、图标用塑料芯片 printer_chip2（据 GunsmithExpansion/VanillaChips.cs:130-137、GunsmithExpansion/VanillaChips.cs:350-360）。她标 360，比芯片价值高 60；4 卷耗材的成本按她店里算 64，成品是原版配件，她的配件芯片货板上没有对应的 gsx 版本（据 GunsmithExpansion/NightShop.cs:109、GunsmithExpansion/NightShop.cs:193）。'
---
