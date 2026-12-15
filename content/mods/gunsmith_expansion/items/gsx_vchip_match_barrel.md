---
item_id: 'gsx_vchip_match_barrel'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机芯片槽：进度 36，投 1 块金属锭（metal_ingot），一次印出 2 根原版比赛级枪管（match_barrel）；带 metal 标记，机器里没装金属打印模组就开不了工，数控模组不是必需。'
    source: '据 GunsmithExpansion/VanillaChips.cs:109-117、GunsmithExpansion/VanillaChips.cs:338-360'
  - type: 'use'
    text: '成品是原版高精度枪管，物品描述写明可提高射击精度；它在 AttachmentInfo 的 GAME_ANY 清单里，mod 不额外限定枪型，只按原版槽位与枪身限制判定能否装上。'
    source: '据 GunsmithExpansion/AttachmentInfo.cs:40-44、GunsmithExpansion/AttachmentInfo.cs:122-146；原版本地化 item_match_barrel_desc'
  - type: 'limit'
    text: '这枚芯片是单蓝图成对出货，不会被弹药批量或近战批量模组加成；它带 PRINTER_CHIP_TAG，订单簿与黑市人脉的减价对它是有效的，不像非芯片货物那样受贴价保护。'
    source: '据 GunsmithExpansion/VanillaChips.cs:350-360、GunsmithExpansion/FinishPrintingPatch.cs:58-73、GunsmithExpansion/NightShop.cs:303-330'
  - type: 'sell'
    text: '她在合同 II 的货架上标 420 出售，芯片价值 350；印一轮的成本按她店里的价目是 1 块金属锭 65，出 2 根枪管。'
    source: '据 GunsmithExpansion/NightShop.cs:191、GunsmithExpansion/NightShop.cs:95、GunsmithExpansion/VanillaChips.cs:109-117'
sources:
  - source: '维克丝的军械库'
    detail: '库存等级 2，合同 II 与二级资格达标后才挂板，每晚 1 枚，基准价 420；只卖不收。（据 GunsmithExpansion/NightShop.cs:191、GunsmithExpansion/NightShop.cs:550-615）'
    probability: '每晚 1 枚（据 GunsmithExpansion/NightShop.cs:550-615）'
related:
  - 'gsx_vchip_silencer2'
  - 'gsx_vchip_compensator'
  - 'gsx_vchip_pistol_switch'
  - 'gsx_ballistic_sight'
  - 'gsx_chip_pouch'
notes: '价格 350、图标用金属芯片 printer_chip4（据 GunsmithExpansion/VanillaChips.cs:109-117、GunsmithExpansion/VanillaChips.cs:350-360）。成品也列在零件箱稀有配件表里（权重 6，合同 II 起可开），但零件箱只在 15% 的判定里追加一件稀有配件，不能稳定量产（据 GunsmithExpansion/Crates.cs:55-66、GunsmithExpansion/Crates.cs:325-340、GunsmithExpansion/Crates.cs:347-358）。'
---
