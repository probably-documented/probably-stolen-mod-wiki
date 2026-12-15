---
item_id: 'gsx_vchip_trigger_group'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机芯片槽：进度 24，投 4 块废金属（scrap_metal），完成时出 2 件原版精调扳机组（trigger_group）；metal 标记为 false，不需要金属打印模组。'
    source: '据 GunsmithExpansion/VanillaChips.cs:92-99、GunsmithExpansion/VanillaChips.cs:350-360'
  - type: 'use'
    text: '成品是原版武器配件 trigger_group（精调扳机组），在 AttachmentInfo 的 GAME_ANY 清单里：mod 不额外限定枪型，只按原版槽位判定；它和本 mod 的竞赛扳机（gsx_match_trigger）是两件不同物品。'
    source: '据 GunsmithExpansion/AttachmentInfo.cs:40-43、GunsmithExpansion/AttachmentInfo.cs:122-146、GunsmithExpansion/GunMods.cs:56'
  - type: 'limit'
    text: '它不是压制机，也不是近战武器芯片，弹药批量模组不会追加产物；芯片带 PRINTER_CHIP_TAG，跳过贴价保护，订单簿与黑市人脉折扣生效。'
    source: '据 GunsmithExpansion/Workshop.cs:793-805、GunsmithExpansion/FinishPrintingPatch.cs:58-67、GunsmithExpansion/NightShop.cs:303-330'
  - type: 'sell'
    text: '在维克丝军械库出货：库存等级 1，要合同 I 与一级资格，基准价 300。'
    source: '据 GunsmithExpansion/NightShop.cs:189'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 1 的货，合同 I 与一级资格到位才挂板，基准价 300；板子只卖不收，买下后跟回店里。成品是原版配件，不在她的芯片货板上。（据 GunsmithExpansion/NightShop.cs:189、GunsmithExpansion/NightShop.cs:550-615）'
related:
  - 'gsx_vchip_internal_springs'
  - 'gsx_match_trigger'
  - 'gsx_modchip_match_trigger'
  - 'gsx_chip_pouch'
notes: '价值 250；图标用塑料芯片 printer_chip2，带 PRINTER_CHIP_TAG；进度 24、4 块废金属出 2 件，比同批高耐久内部弹簧组芯片（进度 24、3 块废金属）多耗 1 块废金属（据 GunsmithExpansion/VanillaChips.cs:84-99、GunsmithExpansion/VanillaChips.cs:350-360）。'
---
