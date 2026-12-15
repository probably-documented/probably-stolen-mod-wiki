---
item_id: 'gsx_vchip_laser2'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '装进 3D 打印机的芯片槽，投入 1 块废金属加 2 个电子元件（scrap_metal + common_electronic），进度 36，一次生产 2 件原版目标捕获装置（laser2）；没有 metal 标记，不需要金属打印模组。'
    source: '据 GunsmithExpansion/VanillaChips.cs:160-171、GunsmithExpansion/VanillaChips.cs:338-360'
  - type: 'use'
    text: '成品是原版智能战术装置，会根据多种条件向目标投射光束；AttachmentInfo 把它列在 GAME_ANY，mod 不额外限制枪型，由原版槽位决定能装到哪把枪上。'
    source: '据 GunsmithExpansion/AttachmentInfo.cs:40-44、GunsmithExpansion/AttachmentInfo.cs:138-180；原版本地化 item_laser2_desc'
  - type: 'limit'
    text: '这枚芯片不是任何压制机或近战蓝图，批量追加条件不会命中它；可收进芯片收纳袋和其他 PRINTER_CHIP_TAG 芯片一起存放，必要时再插进打印机。'
    source: '据 GunsmithExpansion/FinishPrintingPatch.cs:58-73、GunsmithExpansion/Workshop.cs:793-805、GunsmithExpansion/ChipPouch.cs:71-74、GunsmithExpansion/ChipPouch.cs:130-141'
  - type: 'sell'
    text: '合同 II 起在维克丝军械库出售，每晚 1 枚、基准价 480；芯片本身价值 400，吃订单簿与黑市人脉折扣。'
    source: '据 GunsmithExpansion/NightShop.cs:196、GunsmithExpansion/NightShop.cs:303-330、GunsmithExpansion/NightShop.cs:550-615、GunsmithExpansion/VanillaChips.cs:170'
sources:
  - source: '维克丝的军械库'
    detail: '库存等级 2 的塑料芯片，合同 II 与二级资格齐了才挂板，基准价 480；货板只卖不收。（据 GunsmithExpansion/NightShop.cs:196、GunsmithExpansion/NightShop.cs:550-615）'
    probability: '每晚 1 枚（据 GunsmithExpansion/NightShop.cs:550-615）'
related:
  - 'gsx_vchip_ammo_display'
  - 'gsx_vchip_grip_gel'
  - 'gsx_tactical_light'
  - 'gsx_chip_pouch'
notes: '价格 400、图标用塑料芯片 printer_chip2（据 GunsmithExpansion/VanillaChips.cs:160-171、GunsmithExpansion/VanillaChips.cs:350-360）。配方要 1 块废金属（她店里 13）和 2 个 common_electronic（她的货板上没有）；她标 480，比芯片价值高 80（据 GunsmithExpansion/NightShop.cs:101、GunsmithExpansion/NightShop.cs:196）。'
---
