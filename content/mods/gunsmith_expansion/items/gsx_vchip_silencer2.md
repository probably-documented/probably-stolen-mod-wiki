---
item_id: 'gsx_vchip_silencer2'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '芯片槽配方：进度 36，同时投 1 块金属锭和 2 块废金属（metal_ingot + scrap_metal），一次出 2 件原版夜枭消音器（silencer2）；带 metal 标记，必须装金属打印模组，但不需要数控模组。'
    source: '据 GunsmithExpansion/VanillaChips.cs:138-150、GunsmithExpansion/VanillaChips.cs:338-360'
  - type: 'use'
    text: '成品是原版精密多口径消音器，可降低枪声、让开火更难被察觉；mod 把左轮排除在消音器之外：gsx_hand_cannon、gsx_gilded_pistol、gsx_snub_revolver 都拒绝消音器，其余枪型按原版槽位判定。'
    source: '据 GunsmithExpansion/AttachmentInfo.cs:42、GunsmithExpansion/AttachmentInfo.cs:145-175、GunsmithExpansion/Guns.cs:60；原版本地化 item_silencer2_desc'
  - type: 'limit'
    text: '芯片印完可一直留在槽里重复生产，带 PRINTER_CHIP_TAG 时订单簿与黑市人脉的折扣照算；它既不是压制机也不是近战芯片，批量模组不会凭空多给消音器。'
    source: '据 GunsmithExpansion/VanillaChips.cs:350-360、GunsmithExpansion/NightShop.cs:303-330、GunsmithExpansion/FinishPrintingPatch.cs:58-73'
  - type: 'sell'
    text: '合同 II 与二级资格达标后她每晚挂 1 枚，基准价 480；按她店里的料价，1 块金属锭 65 加 2 块废金属 26，合计 91 一轮出 2 件。'
    source: '据 GunsmithExpansion/NightShop.cs:194、GunsmithExpansion/NightShop.cs:95、GunsmithExpansion/NightShop.cs:101、GunsmithExpansion/NightShop.cs:550-615'
sources:
  - source: '维克丝的军械库'
    detail: '库存等级 2 的金属芯片，合同 II 与对应资格到位才上板；基准价 480，芯片价值 400，货板只卖不收。（据 GunsmithExpansion/NightShop.cs:194、GunsmithExpansion/NightShop.cs:550-615、GunsmithExpansion/VanillaChips.cs:148）'
    probability: '每晚 1 枚（据 GunsmithExpansion/NightShop.cs:550-615）'
related:
  - 'gsx_vchip_compensator'
  - 'gsx_vchip_match_barrel'
  - 'gsx_heavy_suppressor'
  - 'gsx_chip_pouch'
notes: '价格 400、图标用金属芯片 printer_chip4（据 GunsmithExpansion/VanillaChips.cs:138-150、GunsmithExpansion/VanillaChips.cs:350-360）。成品夜枭消音器也能从零件箱稀有池开出（权重 6，合同 II 起，箱子 15% 判定才追加稀有配件）；她标 480，比芯片价值高 80（据 GunsmithExpansion/Crates.cs:55-66、GunsmithExpansion/Crates.cs:325-340、GunsmithExpansion/Crates.cs:347-358、GunsmithExpansion/NightShop.cs:194）。'
---
