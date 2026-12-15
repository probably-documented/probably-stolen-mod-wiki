---
item_id: 'gsx_vchip_compensator'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进打印机芯片槽并投 4 块废金属（scrap_metal），进度 24，完成后得到 2 件原版补偿器（compensator）；metal 标记为 true，需要金属打印模组，数控模组不参与这条配方。'
    source: '据 GunsmithExpansion/VanillaChips.cs:151-159、GunsmithExpansion/VanillaChips.cs:338-360'
  - type: 'use'
    text: '成品是原版枪口装置，通过改变火药燃气的逸出方向来降低射击时的枪口上跳；它属于 GAME_ANY，mod 不额外限定枪型，但“蝰蛇”手枪在 NO_MUZZLE 名单里，工具提示会把“蝰蛇”排除在可装枪型之外。'
    source: '据 GunsmithExpansion/AttachmentInfo.cs:42、GunsmithExpansion/AttachmentInfo.cs:145-175、GunsmithExpansion/Guns.cs:64；原版本地化 item_compensator_desc'
  - type: 'limit'
    text: '这是普通芯片而不是压制机芯片，PRINTER_CHIP_TAG 让它的货板价不受贴价保护，订单簿与黑市人脉折扣可以叠到 25% 上限，但批量模组不会增加它的产出。'
    source: '据 GunsmithExpansion/VanillaChips.cs:350-360、GunsmithExpansion/NightShop.cs:303-330、GunsmithExpansion/FinishPrintingPatch.cs:58-73'
  - type: 'sell'
    text: '合同 II 与二级资格齐了才上板，标价 360；4 块废金属按她店里 13 一块算 52，芯片价值 300，挂价高 60。'
    source: '据 GunsmithExpansion/NightShop.cs:195、GunsmithExpansion/NightShop.cs:101、GunsmithExpansion/VanillaChips.cs:157'
sources:
  - source: '维克丝的军械库'
    detail: '库存等级 2 的芯片，合同 II 与对应资格到位后每晚挂板 1 枚，基准价 360；成品补偿器不在她的芯片货板上。（据 GunsmithExpansion/NightShop.cs:195、GunsmithExpansion/NightShop.cs:550-615）'
    probability: '每晚 1 枚（据 GunsmithExpansion/NightShop.cs:550-615）'
related:
  - 'gsx_vchip_silencer2'
  - 'gsx_vchip_match_barrel'
  - 'gsx_muzzle_brake'
  - 'gsx_modchip_muzzle_brake'
  - 'gsx_chip_pouch'
notes: '价格 300、图标用金属芯片 printer_chip4（据 GunsmithExpansion/VanillaChips.cs:151-159、GunsmithExpansion/VanillaChips.cs:350-360）。成品补偿器也进零件箱常见池（权重 5，合同 II 起可开，因 LootRank 把 compensator 定为 2 级），她自己标 360（据 GunsmithExpansion/Crates.cs:30-53、GunsmithExpansion/Crates.cs:347-358、GunsmithExpansion/NightShop.cs:195）。'
---
