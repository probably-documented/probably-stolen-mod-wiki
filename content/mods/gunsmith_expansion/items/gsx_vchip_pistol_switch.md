---
item_id: 'gsx_vchip_pistol_switch'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机芯片槽：进度 24，投 3 块废金属（scrap_metal），完成后一次得到 2 件原版手枪自动阻铁（pistol_switch）；metal 标记为 true，打印机要装金属打印模组，但不要求计算机数控模组。'
    source: '据 GunsmithExpansion/VanillaChips.cs:100-108、GunsmithExpansion/VanillaChips.cs:338-360'
  - type: 'use'
    text: '成品是原版手枪专用改装件，装上后会改变枪械内部机构，使其在持续扣住扳机时连续射击；mod 的适配名单是 printed_gun、handmade_pistol、heavy_handmade_pistol、glock_receiver 四把原版手枪，外加“哨兵10”、“Malorian Arms 3516”、“炸鸡”、“五七”四把 gsx 手枪，塞不进冲锋枪、霰弹枪或左轮。'
    source: '据 GunsmithExpansion/AttachmentInfo.cs:8、GunsmithExpansion/AttachmentInfo.cs:20-22、GunsmithExpansion/ReservedMods.cs:9、GunsmithExpansion/ReservedMods.cs:27-29；原版本地化 item_pistol_switch_desc'
  - type: 'limit'
    text: '它不是压制机芯片，也不是近战武器芯片，弹药批量与近战批量模组都不会追加产物；可以收进 4×4、共 16 格的芯片收纳袋，袋里的 PRINTER_CHIP_TAG 芯片能被打印机配方栏识别。'
    source: '据 GunsmithExpansion/FinishPrintingPatch.cs:58-73、GunsmithExpansion/Workshop.cs:793-805、GunsmithExpansion/ChipPouch.cs:71-74、GunsmithExpansion/ChipPouch.cs:130-141'
  - type: 'sell'
    text: '在维克丝的军械库挂板出售：库存等级 2，要合同 II 与二级资格，基准价 300；芯片属于 PRINTER_CHIP_TAG，跳过贴价保护，订单簿和黑市人脉的折扣照样生效（总折扣封顶 25%）。'
    source: '据 GunsmithExpansion/NightShop.cs:190、GunsmithExpansion/NightShop.cs:303-330、GunsmithExpansion/NightShop.cs:550-615'
sources:
  - source: '维克丝的军械库'
    detail: '合同 II 与二级资格到位后每晚挂板 1 枚，基准价 300；芯片本体价值 250，货板只卖不收。（据 GunsmithExpansion/NightShop.cs:190、GunsmithExpansion/NightShop.cs:550-615、GunsmithExpansion/VanillaChips.cs:106）'
    probability: '每晚 1 枚（据 GunsmithExpansion/NightShop.cs:550-615）'
related:
  - 'gsx_vchip_trigger_group'
  - 'gsx_match_trigger'
  - 'gsx_service_10'
  - 'gsx_five_seven'
  - 'gsx_chip_pouch'
notes: '价格 250、图标用金属芯片 printer_chip4（据 GunsmithExpansion/VanillaChips.cs:100-108、GunsmithExpansion/VanillaChips.cs:350-360）。3 块废金属按她店里 13 一块算 39，一批出 2 件；她标 300，比芯片价值高 50。手册也提醒按件算游戏里的卖家更便宜，这枚芯片要印几轮才回本（据 GunsmithExpansion/NightShop.cs:101、GunsmithExpansion/NightShop.cs:190、Localization/zh.csv:999）。'
---
