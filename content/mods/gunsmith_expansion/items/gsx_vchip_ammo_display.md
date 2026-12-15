---
item_id: 'gsx_vchip_ammo_display'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '装进打印机芯片槽，投入 1 个电子元件（common_electronic）加 1 卷 3D 打印耗材（printer_plastic），进度 30，一次打出 2 件原版弹药显示器（ammo_display）；它没有 metal 标记，不需要金属打印模组。'
    source: '据 GunsmithExpansion/VanillaChips.cs:118-129、GunsmithExpansion/VanillaChips.cs:338-360'
  - type: 'use'
    text: '成品是原版智能显示器，能显示当前弹药的数量和类型；它属于 GAME_ANY，mod 不替它限定枪型，原版枪和 gsx 枪都按各自的原版槽位判定。'
    source: '据 GunsmithExpansion/AttachmentInfo.cs:40-44、GunsmithExpansion/AttachmentInfo.cs:138-180；原版本地化 item_ammo_display_desc'
  - type: 'limit'
    text: '这枚芯片按普通蓝图处理：PRINTER_CHIP_TAG 让它跳过贴价保护、吃维克丝的折扣，但不会触发压制机或近战芯片的额外产出；塑料芯片图标对应非金属件。'
    source: '据 GunsmithExpansion/VanillaChips.cs:352-356、GunsmithExpansion/FinishPrintingPatch.cs:58-73、GunsmithExpansion/NightShop.cs:303-330'
  - type: 'sell'
    text: '合同 II 与二级资格齐了以后在维克丝军械库上板，基准价 420；成品不是她芯片货板上的货，买芯片自己印是拿到它的途径。'
    source: '据 GunsmithExpansion/NightShop.cs:192、GunsmithExpansion/NightShop.cs:550-615'
sources:
  - source: '维克丝的军械库'
    detail: '库存等级 2 的芯片货，合同 II 与二级资格到位才挂板，基准价 420；芯片价值 350，每晚 1 枚。（据 GunsmithExpansion/NightShop.cs:192、GunsmithExpansion/NightShop.cs:550-615、GunsmithExpansion/VanillaChips.cs:128）'
    probability: '每晚 1 枚（据 GunsmithExpansion/NightShop.cs:550-615）'
related:
  - 'gsx_vchip_grip_gel'
  - 'gsx_vchip_laser2'
  - 'gsx_holo_sight'
  - 'gsx_ballistic_sight'
  - 'gsx_chip_pouch'
notes: '价格 350、图标用塑料芯片 printer_chip2（据 GunsmithExpansion/VanillaChips.cs:118-129、GunsmithExpansion/VanillaChips.cs:350-360）。1 卷耗材按她店里 16 算，common_electronic 不在她的货板上；她标 420，比芯片价值高 70（据 GunsmithExpansion/NightShop.cs:109、GunsmithExpansion/NightShop.cs:192）。'
---
